import { fill } from './cms';
import type { SiteView } from './site';

export const formatDimension = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 });
export const formatPrice = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Gap between motifs on a gang sheet, in cm (the pages recommend 5–10 mm). */
export const GANG_SHEET_GAP_CM = 0.5;

/** How many motifs of `w × h` cm fit on one metre of film (roll width × 100 cm), with either orientation. */
export function motifsPerMeter(widthCm: number, heightCm: number, rollWidthCm: number, gapCm = GANG_SHEET_GAP_CM): number {
  const fit = (w: number, h: number) => Math.floor((rollWidthCm + gapCm) / (w + gapCm)) * Math.floor((100 + gapCm) / (h + gapCm));
  return Math.max(fit(widthCm, heightCm), fit(heightCm, widthCm));
}

/** Brustlogo used in the price examples of the guide pages. */
export const LOGO_SIZE_CM = 10;

/** "Mo–Fr 9–18 Uhr, Sa 10–14 Uhr" from `shared.company.openingHours`. */
export function openingHoursLabel(view: SiteView): string {
  const short = (time: string) => time.replace(/^0/, '').replace(/:00$/, '');
  return view.COMPANY.openingHours.map((slot) => `${slot.label} ${short(slot.opens)}–${short(slot.closes)} Uhr`).join(', ');
}

/**
 * Every `{token}` that cms.json texts may use. All values come from the price settings and the
 * company data, so a price change in the admin updates every page at once.
 */
export function pageTokens(view: SiteView) {
  const { settings, COMPANY, cms } = view;
  const basePrice = settings.basePricePerMeter;
  const lowestPrice = settings.tiers[settings.tiers.length - 1].pricePerMeter;
  const priceStand = fill(cms.pages.home.common.priceStand, { priceUpdated: settings.priceUpdatedLabel });
  // Realistic price per motif: metre price ÷ motifs that fit on one gang-sheet metre (same as the /dtf-druckdaten table).
  const formatUnit = (key: string) => {
    const format = settings.formats.find((item) => item.key.toUpperCase() === key);
    return format ? formatPrice.format(basePrice / motifsPerMeter(format.widthCm, format.heightCm, settings.rollWidthCm)) : '';
  };
  const logosPerMeter = motifsPerMeter(LOGO_SIZE_CM, LOGO_SIZE_CM, settings.rollWidthCm);

  const tokens: Record<string, string | number> = {
    price: formatPrice.format(basePrice),
    rollWidth: formatDimension.format(settings.rollWidthCm),
    lowestTierPrice: formatPrice.format(lowestPrice),
    priceStand,
    priceUpdated: settings.priceUpdatedLabel,
    delivery: settings.deliveryLabel,
    years: settings.experienceYears,
    location: settings.locationLabel,
    dpi: settings.recommendedDpi,
    rollArea: formatPrice.format(settings.rollWidthCm / 100),
    hours: openingHoursLabel(view),
    phone: COMPANY.phoneDisplay,
    rating: COMPANY.googleRating,
    a4Price: formatUnit('A4'),
    a6Price: formatUnit('A6'),
    logoPrice: formatPrice.format(basePrice / logosPerMeter),
    logoPriceLowest: formatPrice.format(lowestPrice / logosPerMeter),
  };
  const t = (template: string) => fill(template, tokens);
  return { tokens, t, priceStand };
}
