import { ALL_PAGES, pagesInGroup, GROUPS, type PageLocale } from '../src/data/pages';

function words(locale: { intro: string; sections: { heading: string; paragraphs: string[]; bullets?: string[]; note?: string }[]; faq?: { q: string; a: string }[] }): number {
  const parts: string[] = [locale.intro];
  for (const s of locale.sections) {
    parts.push(s.heading, ...s.paragraphs);
    if (s.bullets) parts.push(...s.bullets);
    if (s.note) parts.push(s.note);
  }
  if (locale.faq) for (const f of locale.faq) parts.push(f.q, f.a);
  return parts.join(' ').trim().split(/\s+/).length;
}

const rows: string[] = [];
for (const g of GROUPS) {
  const pages = pagesInGroup(g.id);
  rows.push(`\n=== ${g.id} ${g.es} (${pages.length}) ===`);
  for (const p of pages) {
    rows.push(
      `${p.priority} ${p.slug.padEnd(26)} es:${String(words(p.es)).padStart(4)}w sec:${p.es.sections.length} faq:${p.es.faq?.length ?? 0} src:${p.es.sources?.length ?? 0} | en:${String(words(p.en)).padStart(4)}w sec:${p.en.sections.length} faq:${p.en.faq?.length ?? 0} src:${p.en.sources?.length ?? 0} | rel:${p.related.length}`
    );
  }
}
console.log(rows.join('\n'));
console.log(`\nTOTAL: ${ALL_PAGES.length} pages, ${ALL_PAGES.length * 2} routes`);

// Check for non-latin contamination (cyrillic etc.) in ES content
const cyrillic = /[\u0400-\u04FF\u3040-\u30FF\u4E00-\u9FFF]/;
for (const p of ALL_PAGES) {
  const esText = JSON.stringify(p.es);
  if (cyrillic.test(esText)) console.log(`!! Cyrillic/CJK in ES: ${p.slug}`);
}

// --- Latin-script language mixing (ES page with English sentences / EN page with Spanish) ---
const EN_MARKERS = new Set('the and with your you this these those from have has will would should could about into than then there their they them are was were been does did its of for but what when where which how who why can may must every each some more most only also well here because through between during before after while without against upon within along across behind toward whether however although unless until since both either neither another other others such same own few many much little less enough several across'.split(' '));
const ES_MARKERS = new Set('el los las del para con una uno unas unos se por más pero como cuando donde porque también desde hasta entre sin sobre este esta esto estos estas ese esa esos esas sus muy ya solo aunque mientras según hay son está están era fue ser tiene tienen nuestro nuestra además luego siempre nunca nada todo todos toda todas otro otra otros otras mismo misma así qué quién cuál cómo dónde cuándo cuánto sino hacia durante mediante tras ante bajo contra salvo excepto les nos te le lo'.split(' '));
const PROPER = [/la recova/g, /la serena/g, /plaza de armas/g, /catedral( de la serena)?/g, /museo arqueol[oó]gico( de la serena)?/g, /iglesia de san agust[ií]n/g, /san agust[ií]n/g, /cienfuegos/g, /cantournet/g, /cordov[eé]z/g, /coquimbo/g, /papaya en alm[ií]bar/g, /elqui/g, /sernatur/g, /sercotec/g, /chile travel/g, /google maps/g, /plus code/g, /d[ií]a de todos los santos/g];

function localeTexts(l: PageLocale): string[] {
  const out = [l.title, l.description, l.h1, l.intro];
  for (const s of l.sections) {
    out.push(s.heading, ...s.paragraphs, ...(s.bullets ?? []));
    if (s.note) out.push(s.note);
  }
  for (const f of l.faq ?? []) out.push(f.q, f.a);
  return out;
}
function tokens(s: string): string[] {
  let t = s.toLowerCase();
  for (const r of PROPER) t = t.replace(r, ' ');
  return t.split(/[^a-záéíóúüñ]+/i).filter(Boolean);
}

console.log('\n--- language mixing (Latin script) ---');
let mix = 0;
for (const p of ALL_PAGES) {
  const check = (l: PageLocale, name: string, markers: Set<string>, slug: string) => {
    for (const str of localeTexts(l)) {
      for (const sentence of str.split(/(?<=[.!?;:])\s+/)) {
        const tk = tokens(sentence);
        if (tk.length < 4) continue;
        const hits = tk.filter((w) => markers.has(w)).length;
        if (hits >= 3) {
          mix++;
          console.log(`[${slug}] ${name} foreign-words:${hits} :: ${sentence.trim().slice(0, 150)}`);
        }
      }
    }
  };
  check(p.es, 'ES', EN_MARKERS, p.slug);
  check(p.en, 'EN', ES_MARKERS, p.enSlug);
}
if (mix === 0) console.log('ok: no cross-language sentences detected');

// --- duplicate title / H1 / description ---
console.log('\n--- duplicate title / H1 / description ---');
const seen = new Map<string, string[]>();
for (const p of ALL_PAGES) {
  for (const [loc, d] of [['es', p.es], ['en', p.en]] as const) {
    for (const field of ['title', 'h1', 'description'] as const) {
      const key = `${loc}:${field}:${d[field].trim().toLowerCase()}`;
      seen.set(key, [...(seen.get(key) ?? []), p.slug]);
    }
  }
}
const dups = [...seen.entries()].filter(([, v]) => v.length > 1);
if (dups.length === 0) console.log('ok: all titles, H1s and descriptions are unique');
for (const [k, v] of dups) console.log(`DUP ${k} -> ${v.join(', ')}`);
