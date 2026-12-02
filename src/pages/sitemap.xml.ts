import type { APIRoute } from 'astro';
import { getPublishedContent, publicCacheHeaders } from '../lib/content';
import { GUIDES, guideContent } from '../lib/guides';
import { absoluteSiteUrl } from '../lib/site';

export const prerender = false;

const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const isDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value);

/** Every indexable page with lastmod and its main image. Legal pages are noindex and stay out. */
export const GET: APIRoute = async ({ request }) => {
  const content = await getPublishedContent();
  const { cms } = content.view;
  // Landing page: last publish in the admin; before that the date maintained in cms.json.
  const homeLastmod = content.publishedAt ? content.publishedAt.toISOString().slice(0, 10) : cms.site.lastmod;
  const home = cms.pages.home;

  const entries = [
    { loc: absoluteSiteUrl(request, '/', cms), lastmod: homeLastmod, priority: '1.0', image: home.hero.image },
    ...GUIDES.map((guide) => {
      const page = guideContent(cms, guide.key);
      return {
        loc: absoluteSiteUrl(request, guide.path, cms),
        lastmod: isDate(page.seo.lastmod) ? page.seo.lastmod : cms.site.lastmod,
        priority: guide.schema === 'Service' ? '0.9' : '0.8',
        image: page.image,
      };
    }),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.map((entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${entry.priority}</priority>
    <image:image>
      <image:loc>${escapeXml(absoluteSiteUrl(request, entry.image.src, cms))}</image:loc>
    </image:image>
  </url>`).join('\n')}
</urlset>`;

  const headers = new Headers({ 'Content-Type': 'application/xml; charset=utf-8' });
  publicCacheHeaders(headers, content);
  return new Response(xml, { headers });
};
