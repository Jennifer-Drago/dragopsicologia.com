export default defineEventHandler((event) => {
  const { globalConfig } = useAppConfig();
  const siteUrl = globalConfig.siteUrl.replace(/\/+$/, '');

  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8');

  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /__nuxt_studio/',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n');
});
