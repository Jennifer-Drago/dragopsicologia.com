import { queryCollection } from '@nuxt/content/server';

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export default defineEventHandler(async (event) => {
  const { globalConfig } = useAppConfig();
  const siteUrl = globalConfig.siteUrl.replace(/\/$/, '');

  const pages = await queryCollection(event, 'content').select('path').all();
  // /gracias and the legal pages are noindex,follow, so they stay out of the
  // sitemap while remaining reachable from the footer.
  const excluded = new Set([
    '/gracias',
    '/aviso-legal',
    '/politica-de-privacidad',
    '/politica-de-cookies',
  ]);
  const paths = pages
    .map((page) => page.path)
    .filter((path) => !excluded.has(path))
    .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

  const urls = paths
    .map((path) => {
      const loc = `${siteUrl}${path}`;
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n  </url>`;
    })
    .join('\n');

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
});
