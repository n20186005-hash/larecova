import { ALL_PAGES, PAGES_BY_SLUG } from '../src/data/pages';

console.log('--- related[] per page ---');
for (const p of ALL_PAGES) {
  const missing = p.related.filter((s) => !PAGES_BY_SLUG[s]);
  console.log(`${p.group} ${p.slug.padEnd(26)} -> ${p.related.join(', ')}${missing.length ? '  !! MISSING: ' + missing.join(',') : ''}`);
}

console.log('\n--- plan required internal links ---');
const required: Record<string, string[]> = {
  horarios: ['como-llegar', 'visitar-domingo'],
  'que-comprar': ['artesanias', 'productos-tipicos'],
  restaurantes: ['comida-tipica', 'donde-almorzar'],
  'que-ver-cerca': ['plaza-de-armas', 'museo-arqueologico', 'itinerario-1-hora']
};
for (const [slug, need] of Object.entries(required)) {
  const p = PAGES_BY_SLUG[slug];
  const miss = need.filter((n) => !p.related.includes(n));
  console.log(`${slug}: ${miss.length ? 'MISSING ' + miss.join(',') : 'ok'}`);
}

console.log('\n--- source label/url inventory ---');
for (const p of ALL_PAGES) {
  for (const s of [...(p.es.sources ?? []), ...(p.en.sources ?? [])]) {
    console.log(`${s.url}  |  ${s.label}`);
  }
}
