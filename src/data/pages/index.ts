import type { ContentPage, GroupId, PageLocale } from './types';
import { pagesVisita } from './a-visita';
import { pagesCompras } from './b-compras';
import { pagesComidas } from './c-comidas';
import { pagesHistoria } from './d-historia';
import { pagesAlrededores } from './e-alrededores';
import { pagesNearby } from './g-nearby';
import { pagesItinerarios } from './f-itinerarios';

export type { ContentPage, GroupId, PageLocale, Section, SourceRef, FaqItem } from './types';

/** Grupos temáticos del plan; `hub` es el slug de la página central de cada grupo. */
export const GROUPS: { id: GroupId; es: string; en: string; hub: string }[] = [
  { id: 'A', es: 'Información práctica', en: 'Practical information', hub: 'horarios' },
  { id: 'B', es: 'Compras y artesanía', en: 'Shopping and crafts', hub: 'que-comprar' },
  { id: 'C', es: 'Comidas y restaurantes', en: 'Food and restaurants', hub: 'restaurantes' },
  { id: 'D', es: 'Historia y cultura', en: 'History and culture', hub: 'historia' },
  { id: 'E', es: 'Qué ver cerca', en: 'What to see nearby', hub: 'que-ver-cerca' },
  { id: 'F', es: 'Rutas de visita', en: 'Visit itineraries', hub: 'itinerario-medio-dia' }
];

export const ALL_PAGES: ContentPage[] = [
  ...pagesVisita,
  ...pagesCompras,
  ...pagesComidas,
  ...pagesHistoria,
  ...pagesAlrededores,
  ...pagesItinerarios,
  ...pagesNearby
];

export const PAGES_BY_SLUG: Record<string, ContentPage> = Object.fromEntries(
  ALL_PAGES.map((page) => [page.slug, page])
);

export const PAGES_BY_EN_SLUG: Record<string, ContentPage> = Object.fromEntries(
  ALL_PAGES.map((page) => [page.enSlug, page])
);

export function pagesInGroup(id: GroupId): ContentPage[] {
  return ALL_PAGES.filter((page) => page.group === id);
}

export function relatedPages(page: ContentPage, locale: 'es' | 'en'): ContentPage[] {
  return page.related
    .map((slug) => PAGES_BY_SLUG[slug])
    .filter((value): value is ContentPage => Boolean(value));
}

export function localePath(page: ContentPage, locale: 'es' | 'en'): string {
  return locale === 'es' ? `/${page.slug}/` : `/en/${page.enSlug}/`;
}

export function localeContent(page: ContentPage, locale: 'es' | 'en'): PageLocale {
  return locale === 'es' ? page.es : page.en;
}
