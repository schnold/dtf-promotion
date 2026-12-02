import type { APIRoute } from 'astro';
import { getPublishedContent, publicCacheHeaders } from '../lib/content';
import { guideLinks } from '../lib/guides';
import { absoluteSiteUrl } from '../lib/site';
import { pageTokens } from '../lib/tokens';

export const prerender = false;

/**
 * /llms.txt (llmstxt.org): a plain summary for AI search engines and assistants, so answers to
 * "Wo kann ich in Berlin DTF drucken lassen?" quote correct prices, address and links.
 */
export const GET: APIRoute = async ({ request }) => {
  const content = await getPublishedContent();
  const { view } = content;
  const { cms, COMPANY, SHOP, settings } = view;
  const { tokens, t } = pageTokens(view);
  const url = (path: string) => absoluteSiteUrl(request, path, cms);

  const lines = [
    `# ${cms.site.name} – DTF Transfers aus Berlin (${COMPANY.brand})`,
    '',
    `> DTF Transfer Meterware (${tokens.rollWidth} × 100 cm) aus eigener Produktion in Berlin-Steglitz: ab ${tokens.price} € pro Meter, Staffel bis ${tokens.lowestTierPrice} €/m, ab 1 Stück, Produktion 24–48 h nach Zahlungseingang, Abholung in Berlin oder Versand in 1–2 Werktagen. Ein Angebot von ${COMPANY.brand} (${COMPANY.legalName}), seit über ${settings.experienceYears} Jahren Textilveredelung in Berlin.`,
    '',
    '## Fakten',
    `- Anbieter: ${COMPANY.brand} (${COMPANY.legalName}), ${COMPANY.street}, ${COMPANY.postalCode} ${COMPANY.city} (${COMPANY.district})`,
    `- Öffnungszeiten: ${tokens.hours}`,
    `- Telefon: ${COMPANY.phoneDisplay} · E-Mail: ${COMPANY.email} · WhatsApp: ${COMPANY.whatsapp}`,
    `- Google-Bewertung: ${COMPANY.googleRating}/5 (${COMPANY.googleRatingUrl})`,
    `- Preise pro Meter (${tokens.priceStand}): ${settings.tiers.map((tier) => `ab ${tier.quantity} m ${tier.pricePerMeter.toFixed(2).replace('.', ',')} €`).join(' · ')}`,
    `- Pressen (Richtwerte der Meterware): 130–150 °C, 7–8 s, Hot Peel, 3–4 s nachpressen`,
    `- Druckdaten: PNG oder PDF, ${settings.recommendedDpi} dpi, transparenter Hintergrund, Linien ab 0,6 mm, CMYK empfohlen; Datencheck kostenlos`,
    `- Haltbarkeit: 50+ Wäschen bei 30–40 °C auf links, ohne Trockner und Weichspüler`,
    '',
    '## Seiten',
    `- [DTF Transfer bestellen – Preise und Rechner](${url('/')}): Meterpreis, Staffelpreise, B2B-Bundles, Vergleich, FAQ`,
    ...guideLinks(cms).map((guide) => `- [${t(guide.title)}](${url(guide.path)}): ${t(guide.teaser)}`),
    '',
    '## Shop (Bestellung)',
    `- [DTF Transfer Meterware bestellen](${SHOP.meterware})`,
    `- [DTF Bundles für Wiederverkäufer](${SHOP.bundleCategory})`,
    `- [Angebot und Kontakt](${SHOP.contact})`,
    `- [Druckvorlagen](${SHOP.templates})`,
    '',
  ];

  const headers = new Headers({ 'Content-Type': 'text/plain; charset=utf-8' });
  publicCacheHeaders(headers, content);
  return new Response(lines.join('\n'), { headers });
};
