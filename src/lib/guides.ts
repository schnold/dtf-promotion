import type { Cms } from './cms';

/**
 * The content pages besides the landing page. Each one targets its own search intent so the
 * site can rank for more than "DTF Transfer bestellen": local (Berlin), how-to (pressen),
 * files (Druckdaten) and comparison (Siebdruck). Text lives in cms.json `pages.<key>`;
 * routes and schema types are code so the admin cannot break URLs.
 */
export const GUIDES = [
  { key: 'dtfDruckBerlin', path: '/dtf-druck-berlin', schema: 'Service' },
  { key: 'dtfTransferPressen', path: '/dtf-transfer-pressen', schema: 'HowTo' },
  { key: 'dtfDruckdaten', path: '/dtf-druckdaten', schema: 'Article' },
  { key: 'dtfVsSiebdruck', path: '/dtf-vs-siebdruck', schema: 'Article' },
] as const;

export type Guide = (typeof GUIDES)[number];
export type GuideKey = Guide['key'];

export interface GuideSection {
  id: string;
  title: string;
  paragraphs: string[];
  /** `tiers` | `formats` | `pixels` | `gangsheet` | `contact` | '' — a block computed from the price settings or company data. */
  widget: string;
  listStyle: string;
  list: string[];
  table: { head: string[]; rows: string[][] };
  links: Array<{ label: string; href: string }>;
}

export interface GuideContent {
  seo: { title: string; description: string; lastmod: string };
  nav: { label: string; title: string; teaser: string };
  hero: { eyebrow: string; h1Line1: string; h1Line2: string; lead: string; ctaLabel: string; ctaHref: string; secondaryCtaLabel: string; secondaryCtaHref: string };
  image: { src: string; alt: string; width: number; height: number; caption: string };
  facts: Array<{ value: string; label: string }>;
  sections: GuideSection[];
  faq: { title: string; items: Array<{ question: string; answer: string }> };
  cta: { eyebrow: string; title: string; text: string; ctaLabel: string; ctaHref: string; secondaryLabel: string; secondaryHref: string };
}

export function guideContent(cms: Cms, key: GuideKey): GuideContent {
  return cms.pages[key] as unknown as GuideContent;
}

export function guideByPath(path: string): Guide | undefined {
  const clean = path.replace(/\/+$/, '');
  return GUIDES.find((guide) => guide.path === clean);
}

/** Guides with their nav texts, for header, footer, home tiles and "Weitere Seiten". */
export function guideLinks(cms: Cms) {
  return GUIDES.map((guide) => ({ ...guide, ...guideContent(cms, guide.key).nav }));
}
