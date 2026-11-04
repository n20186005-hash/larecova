import type { SourceRef } from './types';

/** Fuentes aprobadas para las páginas hijas, en español y en inglés. */
export const SRC = {
  turismoLaSerena: { label: 'Turismo La Serena · La Recova', url: 'https://turismolaserena.cl/la-recova' },
  turismoAlma: { label: 'Turismo La Serena · La Recova, el alma de La Serena', url: 'https://turismolaserena.cl/la-recova-el-alma-de-la-serena/' },
  sernaturVida: { label: 'SERNATUR Coquimbo · Vida Urbana', url: 'https://turismoregiondecoquimbo.cl/vida-urbana/' },
  sernaturPatrimonio: { label: 'SERNATUR Coquimbo · Cultura y Patrimonio', url: 'https://turismoregiondecoquimbo.cl/cultura-y-patrimonio/' },
  chileTravel: { label: 'Chile Travel · La Serena y Coquimbo', url: 'https://chile.travel/destinos/la-serena-y-coquimbo/' },
  sernaturDirectorio: { label: 'SERNATUR · Directorio de servicios turísticos', url: 'https://serviciosturisticos.sernatur.cl/' },
  decreto: { label: 'Decreto municipal de 2015 (portal de transparencia)', url: 'https://transparencia.laserena.cl/documentos/doc_34_2310_02092015024606.pdf' },
  sercotec: { label: 'SERCOTEC · Barrio Comercial La Recova', url: 'https://sitios.sercotec.cl/barrios-comerciales/barrio-la-recova/' },
  maps: { label: 'Google Maps · ficha del lugar', url: 'https://maps.app.goo.gl/Y37TvRasJHfBQmFW6' }
} as const satisfies Record<string, SourceRef>;

export const SRC_EN = {
  turismoLaSerena: { label: 'Turismo La Serena — La Recova (in Spanish)', url: SRC.turismoLaSerena.url },
  turismoAlma: { label: 'Turismo La Serena — “La Recova, el alma de La Serena” (in Spanish)', url: SRC.turismoAlma.url },
  sernaturVida: { label: 'SERNATUR Coquimbo — Vida Urbana (in Spanish)', url: SRC.sernaturVida.url },
  sernaturPatrimonio: { label: 'SERNATUR Coquimbo — Culture and heritage (in Spanish)', url: SRC.sernaturPatrimonio.url },
  chileTravel: { label: 'Chile Travel — La Serena and Coquimbo', url: SRC.chileTravel.url },
  sernaturDirectorio: { label: 'SERNATUR — Tourist services directory (in Spanish)', url: SRC.sernaturDirectorio.url },
  decreto: { label: '2015 municipal decree (transparency portal, in Spanish)', url: SRC.decreto.url },
  sercotec: { label: 'SERCOTEC — La Recova commercial district (in Spanish)', url: SRC.sercotec.url },
  maps: { label: 'Google Maps — place listing', url: SRC.maps.url }
} as const satisfies Record<string, SourceRef>;
