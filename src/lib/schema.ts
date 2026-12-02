import type { Cms } from './cms';
import { absoluteSiteUrl, type SiteView } from './site';

/** One stable @id for the business on every page, so Google merges all mentions into one entity. */
export const businessId = (request: Request, cms: Cms) => `${absoluteSiteUrl(request, '/', cms)}#business`;
export const websiteId = (request: Request, cms: Cms) => `${absoluteSiteUrl(request, '/', cms)}#website`;

/** Berlin as an entity (Wikidata Q64), not just a string: the strongest local signal schema.org offers. */
export const BERLIN = { '@type': 'City', name: 'Berlin', sameAs: ['https://www.wikidata.org/wiki/Q64', 'https://de.wikipedia.org/wiki/Berlin'] } as const;

/** LocalBusiness node shared by the landing page and every guide page. */
export function businessNode(view: SiteView, request: Request) {
  const { cms, COMPANY, SHOP } = view;
  return {
    '@type': 'LocalBusiness',
    '@id': businessId(request, cms),
    name: COMPANY.brand,
    legalName: COMPANY.legalName,
    alternateName: ['BYSELINI', 'Selini Transferprint', cms.site.name],
    description: 'Textilveredelung und DTF-Transferdruck in Berlin-Steglitz: DTF und DTI, Siebdruck, Stick, Sublimation, Flex und Flock aus eigener Produktion.',
    url: SHOP.home,
    logo: absoluteSiteUrl(request, '/brand/selini-shirt-logo-black.png', cms),
    image: absoluteSiteUrl(request, cms.pages.home.seo.ogImage.src, cms),
    telephone: COMPANY.phoneE164,
    email: COMPANY.email,
    priceRange: '€',
    currenciesAccepted: 'EUR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.street,
      postalCode: COMPANY.postalCode,
      addressLocality: COMPANY.city,
      addressRegion: 'Berlin',
      addressCountry: 'DE',
    },
    hasMap: COMPANY.googleRatingUrl,
    openingHoursSpecification: COMPANY.openingHours.map((slot) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: slot.days.split(',').map((day) => `https://schema.org/${day.trim()}`).filter((day) => !day.endsWith('/')),
      opens: slot.opens,
      closes: slot.closes,
    })),
    areaServed: [BERLIN, { '@type': 'Country', name: 'Deutschland' }],
    knowsAbout: ['DTF Transfer', 'DTF Druck', 'Direct to Film', 'DTI Transfer', 'Siebdruck', 'Textildruck', 'Textilveredelung', 'Gang Sheet', 'Transferpresse'],
    sameAs: [...COMPANY.social.map((link) => link.href), COMPANY.googleRatingUrl],
  };
}
