import { Injectable } from '@angular/core';
import { NewsSource } from '../core/models';
import { sanitizePracticeText } from '../core/sanitize-practice-text';
import { StorageService } from '../core/storage.service';

/** Solo fuentes comprobadas que devuelven ítems con texto usable. */
export const NEWS_SOURCES: NewsSource[] = [
  {
    id: 'elpais',
    name: 'El País',
    feedUrl: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada',
  },
  {
    id: 'abc',
    name: 'ABC',
    feedUrl: 'https://www.abc.es/rss/feeds/abcPortada.xml',
  },
  {
    id: 'elmundo',
    name: 'El Mundo',
    feedUrl: 'https://e00-elmundo.uecdn.es/elmundo/rss/portada.xml',
  },
  {
    id: 'lavanguardia',
    name: 'La Vanguardia',
    feedUrl: 'https://www.lavanguardia.com/rss/home.xml',
  },
  {
    id: '20minutos',
    name: '20 Minutos',
    feedUrl: 'https://www.20minutos.es/rss/',
  },
  {
    id: 'eldiario',
    name: 'elDiario.es',
    feedUrl: 'https://www.eldiario.es/rss/',
  },
  {
    id: 'expansion',
    name: 'Expansión',
    feedUrl: 'https://e00-expansion.uecdn.es/rss/portada.xml',
  },
];

@Injectable({ providedIn: 'root' })
export class NewsService {
  readonly sources = NEWS_SOURCES;

  /** Huellas de textos ya usados en esta sesión de app (evitar repeticiones). */
  private readonly recentFingerprints: string[] = [];
  private readonly maxRecent = 40;
  /** Longitud objetivo del texto de práctica (caracteres). */
  private readonly practiceMinLen = 100;
  private readonly practiceMaxLen = 580;

  constructor(private readonly storage: StorageService) {}

  async getPracticeText(
    sourceId: string | 'random'
  ): Promise<{ text: string; sourceName: string }> {
    // Cada petición: feed fresco + elección aleatoria al momento.
    const pool =
      sourceId === 'random'
        ? this.shuffle([...this.sources]).slice(0, 5)
        : this.sources.filter((s) => s.id === sourceId);

    if (!pool.length) {
      throw new Error('No hay fuentes de periódicos configuradas.');
    }

    const errors: string[] = [];
    const options: Array<{ text: string; sourceName: string; fingerprint: string }> =
      [];

    await Promise.all(
      pool.map(async (source) => {
        try {
          const url = this.withCacheBust(source.feedUrl);
          const xml = await this.storage.fetchFeed(url);
          if (!xml || xml.trim().length < 50) {
            throw new Error('Feed vacío o no disponible');
          }
          const texts = this.collectCleanTexts(xml);
          for (const text of texts) {
            options.push({
              text,
              sourceName: source.name,
              fingerprint: this.fingerprint(text),
            });
          }
          if (!texts.length) {
            errors.push(`${source.name}: sin textos limpios en el feed`);
          }
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          errors.push(`${source.name}: ${msg}`);
        }
      })
    );

    if (!options.length) {
      throw new Error(
        `No se pudo obtener texto de periódicos.\n${errors.join('\n')}`
      );
    }

    const fresh = options.filter(
      (o) => !this.recentFingerprints.includes(o.fingerprint)
    );
    const choices = (fresh.length ? fresh : options).sort(
      (a, b) => b.text.length - a.text.length
    );
    // Preferir textos largos: elegir al azar entre la mitad más larga.
    const longPool = choices.slice(0, Math.max(3, Math.ceil(choices.length / 2)));
    const pick = longPool[Math.floor(Math.random() * longPool.length)];
    this.remember(pick.fingerprint);
    return { text: pick.text, sourceName: pick.sourceName };
  }

  /** Extrae todos los textos limpios posibles del feed (uno por noticia). */
  private collectCleanTexts(xml: string): string[] {
    const items = this.extractTags(xml, 'item');
    const entries = items.length ? items : this.extractTags(xml, 'entry');
    if (!entries.length) {
      return [];
    }

    const found: string[] = [];
    const seen = new Set<string>();

    for (const entry of this.shuffle([...entries])) {
      const title = this.toPlainText(this.firstTagText(entry, 'title'));
      // Preferir content:encoded (suele ser el más largo) antes que el resumen.
      const body = this.toPlainText(
        this.firstTagText(entry, 'content:encoded') ||
          this.firstTagText(entry, 'content') ||
          this.firstTagText(entry, 'description') ||
          this.firstTagText(entry, 'summary') ||
          this.firstTagText(entry, 'media:description') ||
          this.firstTagText(entry, 'media:text')
      );

      const candidates: string[] = [];
      if (body.length >= this.practiceMinLen) {
        if (title) {
          candidates.push(`${title}. ${body}`);
        }
        candidates.push(body);
      } else if (body.length >= 80 && title) {
        candidates.push(`${title}. ${body}`);
      }
      if (title.length >= this.practiceMinLen) {
        candidates.push(title);
      }

      // Probar primero los candidatos más largos.
      candidates.sort((a, b) => b.length - a.length);

      for (const candidate of candidates) {
        const normalized = this.normalizePracticeText(candidate);
        if (!this.isCleanPracticeText(normalized)) {
          continue;
        }
        const fp = this.fingerprint(normalized);
        if (seen.has(fp)) {
          continue;
        }
        seen.add(fp);
        found.push(normalized);
        break; // un texto por noticia
      }
    }

    return found;
  }

  private withCacheBust(feedUrl: string): string {
    const sep = feedUrl.includes('?') ? '&' : '?';
    return `${feedUrl}${sep}_=${Date.now()}`;
  }

  private fingerprint(text: string): string {
    return text.slice(0, 120).toLowerCase().replace(/\s+/g, ' ');
  }

  private remember(fp: string): void {
    this.recentFingerprints.unshift(fp);
    if (this.recentFingerprints.length > this.maxRecent) {
      this.recentFingerprints.length = this.maxRecent;
    }
  }

  private extractTags(xml: string, tag: string): string[] {
    const re = new RegExp(`<${tag}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${tag}>`, 'gi');
    return xml.match(re) ?? [];
  }

  private firstTagText(block: string, tag: string): string {
    const escaped = tag.replace(':', '\\:');
    const re = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i');
    const match = block.match(re);
    return match?.[1]?.trim() ?? '';
  }

  /** Convierte HTML/RSS a texto normal legible para mecanografía. */
  private toPlainText(input: string): string {
    if (!input) {
      return '';
    }
    let s = input;

    s = s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi, '$1');
    s = s.replace(/<script[\s\S]*?<\/script>/gi, ' ');
    s = s.replace(/<style[\s\S]*?<\/style>/gi, ' ');
    s = s.replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ');

    // img/source a menudo vienen rotos o sin '>': borrarlos enteros.
    s = s.replace(/<img\b[^>]*>/gi, ' ');
    s = s.replace(/<img\b[\s\S]*?(?=<|$)/gi, ' ');
    s = s.replace(/<(source|meta|link|br|hr|input|col|area|base|embed|param|track|wbr)\b[^>]*\/?>/gi, ' ');
    s = s.replace(
      /<(figure|picture|video|iframe|svg|object|embed|table)[\s\S]*?<\/\1>/gi,
      ' '
    );
    s = s.replace(
      /<\/?(p|div|li|ul|ol|h[1-6]|tr|td|th|br|blockquote|span|strong|em|b|i|section|article|header|footer|nav|main|aside|font|center)[^>]*>/gi,
      ' '
    );
    s = s.replace(/<a\b[^>]*>/gi, ' ');
    s = s.replace(/<\/a>/gi, ' ');
    s = s.replace(/<[^>]+>/g, ' ');
    // Por si quedó basura tipo: img align="left" src="...
    s = s.replace(/<[^>\s]*/g, ' ');

    // Decodificar entidades ANTES de filtrar caracteres (&iacute; → í, etc.).
    s = this.decodeHtmlEntities(s);

    s = s.replace(/https?:\/\/\S+/gi, ' ');
    s = s.replace(/\bwww\.\S+/gi, ' ');
    // Atributos/etiquetas huérfanas tras un strip incompleto.
    s = s.replace(
      /\b(img|src|srcset|href|align|alt|width|height|class|style|sizes|loading|decoding|referrerpolicy|crossorigin|data-[a-z0-9_-]+)\b\s*=\s*("[^"]*"|'[^']*'|\S*)/gi,
      ' '
    );
    s = s.replace(
      /\b(img|src|srcset|href|align|alt|width|height|class|style|sizes|loading|decoding|left|right|center|middle)\b/gi,
      ' '
    );
    s = s.replace(/"[^"]*"/g, ' ');
    s = s.replace(/'[^']*'/g, ' ');
    s = s.replace(/\bLeer\b/gi, ' ');
    s = s.replace(/[<>{}[\]=#\\"']/g, ' ');
    s = s.replace(/…/g, '...');
    s = s.replace(/[—–−‐‑‒]/g, '-');
    s = s.replace(/[«»“”]/g, '"');
    s = s.replace(/[‘’‚‛]/g, "'");
    s = s.replace(/[^\p{L}\p{N}\s.,;:¡!¿?"'\-()%/]/gu, ' ');
    s = s.replace(/\s+/g, ' ').trim();
    s = s.replace(/^[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ¿¡"]+/u, '').trim();
    return s;
  }

  /** &iacute; → í, &#243; → ó, etc. */
  private decodeHtmlEntities(input: string): string {
    const named: Record<string, string> = {
      nbsp: ' ',
      amp: '&',
      quot: '"',
      apos: "'",
      lt: '<',
      gt: '>',
      aacute: 'á',
      eacute: 'é',
      iacute: 'í',
      oacute: 'ó',
      uacute: 'ú',
      Aacute: 'Á',
      Eacute: 'É',
      Iacute: 'Í',
      Oacute: 'Ó',
      Uacute: 'Ú',
      agrave: 'à',
      egrave: 'è',
      igrave: 'ì',
      ograve: 'ò',
      ugrave: 'ù',
      Agrave: 'À',
      Egrave: 'È',
      Igrave: 'Ì',
      Ograve: 'Ò',
      Ugrave: 'Ù',
      ntilde: 'ñ',
      Ntilde: 'Ñ',
      uuml: 'ü',
      Uuml: 'Ü',
      auml: 'ä',
      Auml: 'Ä',
      euml: 'ë',
      Euml: 'Ë',
      iuml: 'ï',
      Iuml: 'Ï',
      ouml: 'ö',
      Ouml: 'Ö',
      ccedil: 'ç',
      Ccedil: 'Ç',
      iexcl: '¡',
      iquest: '¿',
      laquo: '"',
      raquo: '"',
      ldquo: '"',
      rdquo: '"',
      lsquo: "'",
      rsquo: "'",
      hellip: '...',
      mdash: '-',
      ndash: '-',
      middot: '·',
      deg: '°',
      euro: '€',
      copy: '©',
      reg: '®',
      trade: '™',
      szlig: 'ß',
    };

    let s = input;
    s = s.replace(/&([a-zA-Z]+);/g, (full, name: string) => named[name] ?? full);
    s = s.replace(/&#(\d+);/g, (_, n) => {
      const code = Number(n);
      return Number.isFinite(code) ? String.fromCodePoint(code) : ' ';
    });
    s = s.replace(/&#x([0-9a-f]+);/gi, (_, h) => {
      const code = parseInt(h, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : ' ';
    });

    // Resto de entidades con el decodificador del navegador.
    if (/&[a-zA-Z]+;/.test(s) && typeof document !== 'undefined') {
      const ta = document.createElement('textarea');
      ta.innerHTML = s.replace(/[<>]/g, ' ');
      s = ta.value;
    }

    // Basura tipo "r iacute;o" (el & ya se había perdido): repegar acento.
    s = s.replace(
      /\s*([A-Za-z])(acute|grave|uml|circ|tilde|cedil);/g,
      (_, letter: string, mark: string) => {
        const key = `${letter}${mark}`;
        const alt = `${letter.toLowerCase()}${mark}`;
        return named[key] ?? named[alt] ?? ' ';
      }
    );

    return s;
  }

  /** Rechaza textos que aún parecen HTML o no son prosa usable. */
  private isCleanPracticeText(text: string): boolean {
    if (!text || text.length < this.practiceMinLen) {
      return false;
    }
    if (/[<>]|https?:\/\//i.test(text)) {
      return false;
    }
    if (/&[a-z]+;|\b[aeiou](acute|grave|uml|circ);|\b[nN]tilde;/i.test(text)) {
      return false;
    }
    if (
      /\b(img|src|href|align|srcset|onclick|stylesheet|DOCTYPE)\b/i.test(text)
    ) {
      return false;
    }
    const words = text.split(/\s+/).filter(Boolean);
    const junk = words.filter((w) =>
      /^(img|src|href|align|alt|class|style|px|em|left|right)$/i.test(w)
    ).length;
    if (junk > 0) {
      return false;
    }
    return /^[\p{L}¿¡"']/u.test(text);
  }

  private normalizePracticeText(text: string): string {
    return sanitizePracticeText(text, {
      maxLen: this.practiceMaxLen,
      minLen: this.practiceMinLen,
    });
  }

  private shuffle<T>(arr: T[]): T[] {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
}
