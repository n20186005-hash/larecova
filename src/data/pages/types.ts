/**
 * Contrato de contenido para las páginas hijas de la guía.
 * Cada página existe en español (es-CL) y en inglés, con contenido propio,
 * no una traducción palabra por palabra del otro idioma.
 *
 * Reglas de contenido obligatorias:
 * - No inventar horarios, precios, aparcamiento, líneas de bus ni nombres de locales.
 * - Lo no verificado se explica como no verificado, con la fuente y su fecha.
 * - Ninguna valoración de terceros se presenta como propia del sitio.
 */

export type GroupId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export type Section = {
  /** Encabezado visible (h2). */
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  /** Aviso breve al pie de la sección; se usa para matizar datos no verificados. */
  note?: string;
};

export type SourceRef = {
  label: string;
  url: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

export type PageLocale = {
  /** <title> independiente de la página. */
  title: string;
  /** <meta name="description">. */
  description: string;
  /** H1 de la página. */
  h1: string;
  /** Respuesta directa que se muestra en el primer bloque (mobile-first). */
  intro: string;
  sections: Section[];
  faq?: FaqItem[];
  sources?: SourceRef[];
};

export type ContentPage = {
  reviewedOn?: string;
  destination?: { name: string; address: string; mapUrl: string };
  /** Ruta en español: /<slug>/ */
  slug: string;
  /** Ruta en inglés: /en/<enSlug>/ */
  enSlug: string;
  group: GroupId;
  priority: 'P0' | 'P1' | 'P2';
  /** Palabra clave principal en español (según el plan). */
  keyword: string;
  /** Palabra clave principal en inglés. */
  keywordEn: string;
  /** Slugs (en español) de páginas relacionadas para el bloque de enlazado interno. */
  related: string[];
  es: PageLocale;
  en: PageLocale;
};
