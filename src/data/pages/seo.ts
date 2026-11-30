import { ATTRACTION, DOMAIN_URL, SITE_NAME } from '../site';
import type { ContentPage } from './types';

type Crumb = { name: string; href: string };

/**
 * Datos estructurados de una página hija: Article + BreadcrumbList + FAQPage (si existe).
 * El FAQ se marca también como FAQPage, pero el contenido se presenta siempre en el cuerpo,
 * sin depender de resultados enriquecidos.
 */
export function buildPageJsonLd(
  page: ContentPage,
  locale: 'es' | 'en',
  canonical: string,
  crumbs: Crumb[]
): Record<string, unknown>[] {
  const content = locale === 'es' ? page.es : page.en;

  const article: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${canonical}#article`,
    headline: content.h1,
    description: content.description,
    inLanguage: locale === 'es' ? 'es-CL' : 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    isPartOf: { '@id': `${DOMAIN_URL}/#website` },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: DOMAIN_URL },
    about: page.destination ? {
      '@type': 'Place',
      '@id': `${canonical}#place`,
      name: page.destination.name,
      address: page.destination.address,
      hasMap: page.destination.mapUrl
    } : {
      '@type': ['TouristAttraction', 'Place'],
      '@id': `${DOMAIN_URL}/#attraction`,
      name: ATTRACTION.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: ATTRACTION.streetAddress,
        addressLocality: ATTRACTION.addressLocality,
        addressRegion: ATTRACTION.addressRegion,
        postalCode: ATTRACTION.postalCode,
        addressCountry: ATTRACTION.addressCountry
      },
      hasMap: ATTRACTION.googleMapsUrl
    }
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.href, DOMAIN_URL).href
    }))
  };

  const list: Record<string, unknown>[] = [article, breadcrumb];

  if (content.faq?.length) {
    list.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a }
      }))
    });
  }

  return list;
}
