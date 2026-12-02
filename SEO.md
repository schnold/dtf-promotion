# SEO setup – dtf-transferprint.de

Goal: rank for DTF searches in Germany, and especially in Berlin, and send buyers to selini-shirt.de.

## On the site (in the code)

| Page | Search intent | Schema |
|---|---|---|
| `/` | DTF Transfer bestellen, DTF Meterware, DTF Preise | LocalBusiness, Product (Staffelpreise as UnitPriceSpecification), FAQPage, Breadcrumb |
| `/dtf-druck-berlin` | DTF Druck Berlin, DTF Transfer Berlin abholen, DTF drucken lassen Berlin | Service (areaServed Berlin, Wikidata Q64), FAQPage |
| `/dtf-transfer-pressen` | DTF pressen Temperatur, DTF aufbügeln, Hot Peel | Article, HowTo, FAQPage |
| `/dtf-druckdaten` | DTF Druckdaten, Gang Sheet erstellen, DTF dpi | Article, FAQPage |
| `/dtf-vs-siebdruck` | DTF oder Siebdruck, DTF vs Flex, Kosten | Article, FAQPage |

- One LocalBusiness entity (`https://dtf-transferprint.de/#business`) on every page, with address, opening hours, Google Maps link and Berlin as a City entity.
- Text lives in `src/data/cms.json` and can be edited in `/admin` (pages "Unterseite: …"). Prices come from the price settings, so a price change updates every page, the sitemap and `/llms.txt`.
- `/sitemap.xml` lists all five pages with lastmod and image. Legal pages are `noindex` and stay out of it.
- `/llms.txt` gives AI search engines a short, current summary.
- Trailing slashes 301-redirect to the version without one (middleware).
- Fields for search-engine verification are under "Website & Live-URL → Suchmaschinen-Verifizierung" in the admin.

## Off the site (must be done by hand: this is what wins the Berlin map pack)

1. **Google Search Console**: add the domain `dtf-transferprint.de` (DNS TXT at one.com, or the meta field in the admin) and submit `https://dtf-transferprint.de/sitemap.xml`. Then use URL inspection → "Request indexing" for the four new pages.
2. **Bing Webmaster Tools**: import the property from Search Console. Bing also feeds ChatGPT search and Copilot.
3. **Google Business Profile** (Selini-Shirt, Klingsorstraße): add "DTF-Transfers" as a product or service, linking to `https://dtf-transferprint.de/dtf-druck-berlin`. Post photos of the DTF machine, gang sheets and finished shirts. Ask happy DTF customers to mention "DTF" in their review.
4. **Backlinks from your own properties**: link from selini-shirt.de (`/dtf-transfers/` and `/dtf-ratgeber-und-infos`) to the matching dtf-transferprint.de pages with descriptive anchors. Add the site to the Instagram, Facebook and YouTube bios and descriptions.
5. **Citations with identical NAP** (BYSELINI UG / Selini-Shirt, Klingsorstraße 31-33, 12167 Berlin, +49 179 1298038): Apple Business Connect, Bing Places, Gelbe Seiten, Das Örtliche, 11880, Cylex, Yelp, wer liefert was. Use the same spelling everywhere.
6. **Local links**: Berlin sports clubs, bands, labels and agencies you print for (a "Druck: Selini-Shirt" credit link), plus Berlin business directories (IHK, Bezirks-Wirtschaftsförderung Steglitz-Zehlendorf).
7. **Check after 4–6 weeks**: in Search Console, look at queries containing "berlin", "dtf druck" and "dtf pressen". Pages with impressions but a low CTR get a sharper title and description in the admin.

## Open points to confirm with the shop

- Production time: the shop's DTF page says "24–48 h" in one place and "3–7 Werktage" in its FAQ. The satellite uses 24–48 h (per SELINI-BRIEF.md). Align the shop.
- Abholzeiten: the opening hours (Mo–Fr 9–18, Sa 10–14) come from selini-shirt.de/kontakt. The pages ask customers to call before picking up.
