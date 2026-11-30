import { Injectable } from '@angular/core';
import { sanitizePracticeText } from '../core/sanitize-practice-text';
import { StorageService } from '../core/storage.service';
import { WeakKey } from '../stats/key-aggregate';
import {
  analyzeWeakCoverage,
  boostMissingKeys,
  countableTargets,
  looksLikeDrillJunk,
  minOccurrencesFor,
  dedupeRepeatedSentences,
  scrubDrillGarbage,
  softTrimBase,
} from './force-weak-keys';

/** Modelo por defecto si el perfil no elige otro. */
export const DEFAULT_OLLAMA_MODEL = 'gemma3';

export interface OllamaModelInfo {
  name: string;
  size?: number;
}

@Injectable({ providedIn: 'root' })
export class OllamaService {
  constructor(private readonly storage: StorageService) {}

  async listModels(): Promise<OllamaModelInfo[]> {
    const raw = await this.storage.ollamaRequest('GET', '/api/tags');
    const data = JSON.parse(raw) as {
      models?: Array<{ name?: string; size?: number }>;
    };
    return (data.models ?? [])
      .map((m) => ({
        name: (m.name ?? '').trim(),
        size: m.size,
      }))
      .filter((m) => m.name)
      .sort((a, b) => a.name.localeCompare(b.name, 'es'));
  }

  async isAvailable(preferredModel: string): Promise<{
    ok: boolean;
    hasModel: boolean;
    models: OllamaModelInfo[];
    model: string;
    detail: string;
  }> {
    const model = (preferredModel || DEFAULT_OLLAMA_MODEL).trim();
    try {
      await this.storage.ensureOllama();
      const models = await this.listModels();
      const names = models.map((m) => m.name.toLowerCase());
      const base = model.toLowerCase().split(':')[0];
      const hasModel = names.some(
        (n) => n === model.toLowerCase() || n === base || n.startsWith(`${base}:`)
      );
      return {
        ok: true,
        hasModel,
        models,
        model,
        detail: hasModel
          ? `Ollama listo · modelo ${model}`
          : models.length
            ? `Ollama responde, pero no está «${model}». Elige otro en Ajustes o ejecuta: ollama pull ${model}`
            : `Ollama responde sin modelos. Instala uno, p. ej.: ollama pull ${DEFAULT_OLLAMA_MODEL}`,
      };
    } catch (err) {
      return {
        ok: false,
        hasModel: false,
        models: [],
        model,
        detail:
          err instanceof Error
            ? err.message
            : 'No se pudo contactar con Ollama en http://127.0.0.1:11434',
      };
    }
  }

  async generatePracticeText(
    weakKeys: WeakKey[],
    modelName: string,
    onStatus?: (status: string) => void
  ): Promise<string> {
    const say = (msg: string) => onStatus?.(msg);
    const model = (modelName || DEFAULT_OLLAMA_MODEL).trim();
    const targets = countableTargets(weakKeys);
    if (!targets.length) {
      throw new Error('No hay caracteres débiles para forzar en el texto.');
    }

    const priority = targets.slice(0, Math.max(1, Math.ceil(targets.length / 2)));

    // 1) Borrador inicial.
    say('Escribiendo el primer borrador…');
    let draft = await this.generateOnce(model, this.buildDraftPrompt(targets, priority));
    if (!draft) {
      throw new Error(
        'El modelo devolvió un texto no usable. Prueba de nuevo.'
      );
    }

    let report = analyzeWeakCoverage(draft, targets);

    // 2) Si falta cobertura, revisar y mejorar SOBRE el mismo borrador (hasta 2 pases).
    for (let revise = 0; revise < 2 && !report.ok; revise++) {
      say(
        revise === 0
          ? 'Revisando el borrador y completando letras…'
          : 'Segundo pase de mejora…'
      );
      const improved = await this.generateOnce(
        model,
        this.buildRevisePrompt(draft, targets, priority, report)
      );
      if (!improved) {
        continue;
      }
      const nextReport = analyzeWeakCoverage(improved, targets);
      // Conservar si cubre igual o mejor (no tirar un buen borrador por uno peor).
      if (
        nextReport.coveredCount > report.coveredCount ||
        (nextReport.coveredCount === report.coveredCount &&
          improved.length >= draft.length * 0.7)
      ) {
        draft = improved;
        report = nextReport;
      }
    }

    // 3) Recorte + refuerzo local solo de lo que aún falte.
    say('Pulidiendo el texto…');
    const base = softTrimBase(scrubDrillGarbage(draft), 520);
    const missingAfter = analyzeWeakCoverage(base, targets).missing;
    const boosted = scrubDrillGarbage(
      boostMissingKeys(base, missingAfter, targets)
    );
    const finalText = this.tidyFinal(boosted);
    const finalReport = analyzeWeakCoverage(finalText, targets);

    if (!finalReport.ok) {
      say('Ajustando las últimas letras…');
      const priorityMissing = finalReport.missing.filter((k) =>
        priority.some((p) => p.key === k.key)
      );
      const restMissing = finalReport.missing.filter(
        (k) => !priority.some((p) => p.key === k.key)
      );
      const again = this.tidyFinal(
        boostMissingKeys(
          finalText,
          [...priorityMissing, ...restMissing],
          targets
        )
      );
      const againReport = analyzeWeakCoverage(again, targets);
      if (!againReport.ok) {
        throw new Error(
          `Solo se cubrieron ${againReport.coveredCount} de ${againReport.totalCount} letras débiles (hace falta más de la mitad). Prueba otra vez.`
        );
      }
      return again;
    }

    say('Listo.');
    return finalText;
  }

  private async generateOnce(model: string, prompt: string): Promise<string> {
    const rawResponse = await this.callGenerate(model, prompt);
    const scrubbed = scrubDrillGarbage(rawResponse);
    if (looksLikeDrillJunk(scrubbed)) {
      return '';
    }
    const cleaned = sanitizePracticeText(scrubbed, {
      maxLen: 580,
      minLen: 70,
    });
    if (!cleaned || looksLikeDrillJunk(cleaned)) {
      return '';
    }
    return cleaned;
  }

  private tidyFinal(text: string): string {
    let s = dedupeRepeatedSentences(
      text.replace(/\s+/g, ' ').trim().normalize('NFC')
    );
    if (s && !/[.!?…]$/.test(s)) {
      s += '.';
    }
    return s;
  }

  private fmtKey(k: WeakKey): string {
    if (k.key === ' ') {
      return '[espacio]';
    }
    if (k.key === 'ShiftL' || k.key === 'ShiftR') {
      return '[Mayús]';
    }
    return `「${k.key}」`;
  }

  private targetLines(targets: WeakKey[], from: number, to: number): string {
    return targets
      .slice(from, to)
      .map((k, i) => {
        const rank = from + i;
        const need = minOccurrencesFor(k.key, rank);
        if (k.key === 'ShiftL' || k.key === 'ShiftR') {
          return `- [Mayús] → al menos ${need} mayúsculas o signos con Mayús, repartidas en frases distintas`;
        }
        return `- ${this.fmtKey(k)} → al menos ${need} veces, repartidas en frases distintas (exacta; mayúscula≠minúscula)`;
      })
      .join('\n');
  }

  private buildDraftPrompt(targets: WeakKey[], priority: WeakKey[]): string {
    const examples = priority
      .slice(0, 6)
      .map((k) => this.exampleSnippet(k.key))
      .filter(Boolean)
      .join(' ');

    return `Escribes en español de España un texto de práctica de mecanografía (320–520 caracteres; no más largo).
Puede ser un conjunto de frases independientes: no hace falta una historia seguida.
Cada frase debe ser natural y con sentido por sí misma.

OBJETIVO OCULTO: usa con naturalidad estos caracteres (no los menciones ni los listes):

PRIORIDAD ALTA:
${this.targetLines(targets, 0, priority.length)}

PRIORIDAD MEDIA:
${priority.length < targets.length ? this.targetLines(targets, priority.length, targets.length) : '(ninguno)'}

REPARTO: si un carácter debe salir 3 veces, ponlo en frases distintas del texto; NUNCA amontones (mal: "a las 5 en el andén 5 del día 5"). Mejor: una aparición por frase, en sitios distintos.

CÓMO hacerlo bien: nombres (Tomás, Quique, Sara), horas (las 8), palabras normales (taxi, éxito). Orientación: ${examples}

PROHIBIDO:
- Listar letras o cifras: "T, t, x, x, 8, 8"
- Repetir la misma letra seguida: "wwww", "ooooo"
- Escribir "wow", "practica", "con la letra", "repite"
- Comillas angulares « » u otros signos tipográficos raros
- Deletrear o explicar las teclas

REGLA: T ≠ t; x ≠ X; 8 es el dígito ocho.

Responde SOLO con el texto, nada más.

Texto:`;
  }

  private buildRevisePrompt(
    draft: string,
    targets: WeakKey[],
    priority: WeakKey[],
    report: ReturnType<typeof analyzeWeakCoverage>
  ): string {
    const gaps = report.weakCounts
      .filter((row) => row.count < row.need)
      .sort((a, b) => a.rank - b.rank)
      .map((row) => {
        const label =
          row.key === 'ShiftL' || row.key === 'ShiftR'
            ? '[Mayús]'
            : `「${row.key}」`;
        const faltan = row.need - row.count;
        return `- ${label}: ahora ${row.count}, hace falta ${row.need} (añade ${faltan} más en frases distintas)`;
      })
      .join('\n');

    const priorityHint = priority
      .slice(0, 5)
      .map((k) => this.fmtKey(k))
      .join(' ');

    return `Mejoras un texto de práctica de mecanografía en español de España.

REGLA PRINCIPAL: parte del BORRADOR de abajo. Conserva lo que esté bien; reescribe o añade frases solo para cubrir lo que falta.
NO tires el borrador ni escribas un texto totalmente nuevo desde cero.
Si algo ya cumple, déjalo.

BORRADOR ACTUAL:
"""
${draft}
"""

LO QUE AÚN FALTA (prioridad alta primero: ${priorityHint}):
${gaps || '(casi cubierto; pulir naturalidad)'}

REPARTO: las apariciones nuevas van en frases distintas; prohibido amontonar en una sola (mal: "andén 5 del día 5 a las 5").

PROHIBIDO: listar teclas, drills, "practica", comillas « », deletrear.

Devuelve SOLO el texto completo ya mejorado (borrador + cambios), nada más.

Texto mejorado:`;
  }

  private exampleSnippet(key: string): string {
    if (key === 'ShiftL' || key === 'ShiftR') {
      return '...Tomás llegó a Sevilla...';
    }
    if (key === '8') {
      return '...quedó a las 8. Más tarde el tren 8...';
    }
    if (key === '5') {
      return '...sala 5. Por la tarde, el día 5...';
    }
    if (key === 'x') {
      return '...un taxi. Luego el fax...';
    }
    if (key === 'X') {
      return '...Xavier. Luego Ximena...';
    }
    if (key.length === 1 && /[A-ZÁÉÍÓÚÜÑ]/.test(key)) {
      return `...nombre con ${key} en una frase; otra frase distinta también...`;
    }
    if (key.length === 1 && /[a-záéíóúüñ]/.test(key)) {
      return `...una frase con ${key}; otra aparte también con ${key}...`;
    }
    return '';
  }

  private async callGenerate(model: string, prompt: string): Promise<string> {
    const raw = await this.storage.ollamaRequest('POST', '/api/generate', {
      model,
      prompt,
      stream: false,
      options: {
        temperature: 0.55,
        top_p: 0.9,
        num_predict: 750,
        repeat_penalty: 1.35,
      },
    });

    let data: { response?: string; error?: string };
    try {
      data = JSON.parse(raw);
    } catch {
      throw new Error('Respuesta de Ollama no válida.');
    }
    if (data.error) {
      throw new Error(data.error);
    }
    return data.response ?? '';
  }
}
