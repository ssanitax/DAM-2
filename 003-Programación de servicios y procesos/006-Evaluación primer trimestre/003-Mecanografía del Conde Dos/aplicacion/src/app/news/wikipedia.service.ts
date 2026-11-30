import { Injectable } from '@angular/core';
import { sanitizePracticeText } from '../core/sanitize-practice-text';
import { StorageService } from '../core/storage.service';

interface WikiPage {
  title: string;
  extract: string;
}

export interface WikiTopic {
  id: string;
  name: string;
  /** Categorías de la Wikipedia en español (sin el prefijo Categoría:). */
  categories: string[];
}

@Injectable({ providedIn: 'root' })
export class WikipediaService {
  private readonly recentTitles: string[] = [];
  private readonly maxRecent = 30;
  private readonly practiceMinLen = 100;
  private readonly practiceMaxLen = 580;
  private readonly apiOrigin = 'https://es.wikipedia.org/w/api.php';
  private readonly sortLetters = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ0123456789';

  /** Temas elegibles en Zona libre. */
  readonly topics: WikiTopic[] = [
    { id: 'any', name: 'Cualquiera', categories: [] },
    { id: 'trivia', name: 'Cultura general', categories: ['Cultura', 'Arte'] },
    { id: 'deportes', name: 'Deportes', categories: ['Deportes'] },
    { id: 'sociedad', name: 'Sociedad', categories: ['Sociedad'] },
    {
      id: 'redes',
      name: 'Redes sociales',
      categories: ['Redes_sociales', 'Internet'],
    },
    { id: 'ciencia', name: 'Ciencia', categories: ['Ciencia'] },
    { id: 'historia', name: 'Historia', categories: ['Historia'] },
    { id: 'cine', name: 'Cine y TV', categories: ['Cine', 'Televisión'] },
    { id: 'musica', name: 'Música', categories: ['Música'] },
    {
      id: 'tecnologia',
      name: 'Tecnología',
      categories: ['Tecnología', 'Informática'],
    },
    { id: 'naturaleza', name: 'Naturaleza', categories: ['Naturaleza', 'Biología'] },
    {
      id: 'gastronomia',
      name: 'Gastronomía',
      categories: ['Gastronomía', 'Cocina'],
    },
  ];

  constructor(private readonly storage: StorageService) {}

  async getPracticeText(
    topicId = 'any'
  ): Promise<{ text: string; sourceName: string }> {
    const topic =
      this.topics.find((t) => t.id === topicId) ?? this.topics[0];
    const errors: string[] = [];

    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const pages =
          topic.id === 'any' || !topic.categories.length
            ? await this.fetchRandomPages(attempt)
            : await this.fetchCategoryPages(topic, attempt);

        const pool = this.buildPool(pages);
        if (!pool.length) {
          errors.push(`Intento ${attempt + 1}: sin extractos útiles`);
          continue;
        }

        const pick = pool[Math.floor(Math.random() * Math.min(3, pool.length))];
        this.remember(pick.title);
        const topicLabel =
          topic.id === 'any' ? 'Wikipedia' : `Wikipedia · ${topic.name}`;
        return {
          text: pick.text,
          sourceName: `${topicLabel} · ${pick.title}`,
        };
      } catch (err) {
        errors.push(err instanceof Error ? err.message : String(err));
      }
    }

    throw new Error(
      `No se pudo obtener texto de Wikipedia.\n${errors.join('\n')}`
    );
  }

  private async fetchRandomPages(attempt: number): Promise<WikiPage[]> {
    const url =
      `${this.apiOrigin}?action=query&format=json` +
      `&generator=random&grnnamespace=0&grnlimit=8` +
      `&prop=extracts&explaintext=1&exintro=0&exchars=750&origin=*` +
      `&_=${Date.now()}-${attempt}`;
    const raw = await this.storage.fetchFeed(url);
    return this.parsePages(raw);
  }

  private async fetchCategoryPages(
    topic: WikiTopic,
    attempt: number
  ): Promise<WikiPage[]> {
    const cat =
      topic.categories[attempt % topic.categories.length] ??
      topic.categories[0];
    const letter =
      this.sortLetters[Math.floor(Math.random() * this.sortLetters.length)];
    const gcmTitle = encodeURIComponent(`Categoría:${cat}`);
    const prefix = encodeURIComponent(letter);
    const url =
      `${this.apiOrigin}?action=query&format=json&origin=*` +
      `&generator=categorymembers&gcmtitle=${gcmTitle}` +
      `&gcmnamespace=0&gcmtype=page&gcmlimit=24` +
      `&gcmsort=sortkey&gcmstartsortkeyprefix=${prefix}` +
      `&prop=extracts&explaintext=1&exintro=0&exchars=750` +
      `&_=${Date.now()}-${attempt}`;
    const raw = await this.storage.fetchFeed(url);
    const pages = this.parsePages(raw);
    if (pages.length) {
      return pages;
    }
    // Sin resultados con ese prefijo: misma categoría sin prefijo.
    const fallback =
      `${this.apiOrigin}?action=query&format=json&origin=*` +
      `&generator=categorymembers&gcmtitle=${gcmTitle}` +
      `&gcmnamespace=0&gcmtype=page&gcmlimit=24` +
      `&prop=extracts&explaintext=1&exintro=0&exchars=750` +
      `&_=${Date.now()}-fb-${attempt}`;
    return this.parsePages(await this.storage.fetchFeed(fallback));
  }

  private buildPool(
    pages: WikiPage[]
  ): Array<{ title: string; text: string }> {
    const mapped = pages.map((p) => ({
      title: p.title,
      text: this.normalizePracticeText(p.extract),
    }));
    const fresh = mapped
      .filter(
        (p) =>
          p.text.length >= this.practiceMinLen &&
          this.isCleanPracticeText(p.text) &&
          !this.recentTitles.includes(p.title)
      )
      .sort((a, b) => b.text.length - a.text.length);
    if (fresh.length) {
      return fresh;
    }
    return mapped
      .filter(
        (p) =>
          p.text.length >= this.practiceMinLen &&
          this.isCleanPracticeText(p.text)
      )
      .sort((a, b) => b.text.length - a.text.length);
  }

  private parsePages(raw: string): WikiPage[] {
    let data: {
      query?: { pages?: Record<string, { title?: string; extract?: string }> };
    };
    try {
      data = JSON.parse(raw);
    } catch {
      throw new Error('Respuesta de Wikipedia no válida');
    }
    const pages = data.query?.pages;
    if (!pages) {
      return [];
    }
    return Object.values(pages)
      .map((p) => ({
        title: (p.title ?? '').trim(),
        extract: (p.extract ?? '').trim(),
      }))
      .filter((p) => p.title && p.extract);
  }

  private remember(title: string): void {
    this.recentTitles.unshift(title);
    if (this.recentTitles.length > this.maxRecent) {
      this.recentTitles.length = this.maxRecent;
    }
  }

  private normalizePracticeText(text: string): string {
    const pre = text.replace(/\[[\d\s,;-]+\]/g, ' ');
    return sanitizePracticeText(pre, {
      maxLen: this.practiceMaxLen,
      minLen: this.practiceMinLen,
    });
  }

  private isCleanPracticeText(text: string): boolean {
    if (!text || text.length < this.practiceMinLen) {
      return false;
    }
    if (/[<>]|https?:\/\//i.test(text)) {
      return false;
    }
    if (/^puede referirse a:/i.test(text) || /desambiguaci[oó]n/i.test(text)) {
      return false;
    }
    return /^[\p{L}¿¡"']/u.test(text);
  }
}
