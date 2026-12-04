// LAB Direction A: the sample goals behind the signature sentence and its live choice. Each one is read from the
// product's own M1 fragment (home and the four industry variants), so the sentence, its underlined parts and the three
// data chips are exactly what the preview shows. Nothing is invented here.
import { frag } from '../../../v7/fragments';
import type { Locale } from '../../../i18n';

export type Part = { k?: 'target' | 'metric' | 'date'; s: string };
export type Chip = { label: string; value: string; you: boolean };
export type Goal = { id: string; parts: Part[]; chips: Chip[]; href: string };

const SOURCES: { id: string; variant?: string; href: string }[] = [
  { id: 'quotes', href: '/mateos/' },
  { id: 'insurance', variant: 'insurance', href: '/industries/insurance/' },
  { id: 'manufacturing', variant: 'manufacturing', href: '/industries/manufacturing/' },
  { id: 'logistics', variant: 'logistics-and-distribution', href: '/industries/logistics-and-distribution/' },
  { id: 'construction', variant: 'construction-and-real-estate', href: '/industries/construction-and-real-estate/' },
];

/** Split the fragment's <p class="m-hero-text"> into plain runs and highlighted runs (target, metric, date). */
function parts(html: string): Part[] {
  const m = /<p class="m-hero-text">([\s\S]*?)<\/p>/.exec(html);
  if (!m) throw new Error('direction-a: no m-hero-text');
  const out: Part[] = [];
  const re = /<span class="m-hero-hl" data-k="(target|metric|date)">([\s\S]*?)<\/span>/g;
  let last = 0, r: RegExpExecArray | null;
  while ((r = re.exec(m[1]))) {
    if (r.index > last) out.push({ s: m[1].slice(last, r.index) });
    out.push({ k: r[1] as Part['k'], s: r[2] });
    last = r.index + r[0].length;
  }
  if (last < m[1].length) out.push({ s: m[1].slice(last) });
  return out;
}

function chips(html: string): Chip[] {
  const box = /<div class="m-hero-chips">([\s\S]*?)<\/div>/.exec(html);
  if (!box) throw new Error('direction-a: no m-hero-chips');
  const out: Chip[] = [];
  const re = /<span class="v7-chip( is-you)?"><b>([\s\S]*?)<\/b><span>([\s\S]*?)<\/span><\/span>/g;
  let r: RegExpExecArray | null;
  while ((r = re.exec(box[1]))) out.push({ you: !!r[1], label: r[2], value: r[3] });
  return out;
}

export function goals(locale: Locale): Goal[] {
  return SOURCES.map((g) => {
    const html = frag('M1', locale, g.variant);
    return { id: g.id, parts: parts(html), chips: chips(html), href: g.href };
  });
}

/** The words of a run, each kept with its following space, so every word can carry its own underline segment. */
export const words = (s: string) => s.split(/(?<=\s)/).filter((w) => w.length);
