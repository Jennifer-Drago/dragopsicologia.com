import tailwindcss from '@tailwindcss/vite';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-07-10',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  devServer: {
    port: 5327,
  },

  routeRules: {
    '/estres-y-ansiedad': {
      redirect: { to: '/terapia-online', statusCode: 301 },
    },
    '/licensing': { redirect: { to: '/aviso-legal', statusCode: 301 } },
    '/changelog': {
      redirect: { to: '/politica-de-privacidad', statusCode: 301 },
    },
    '/servicios-copy': {
      redirect: { to: '/terapia-online', statusCode: 301 },
    },
    '/tarifas': {
      redirect: { to: '/terapia-online#tarifas', statusCode: 301 },
    },
    '/servicios': { redirect: { to: '/terapia-online', statusCode: 301 } },
    '/servicios/poliamor-y-no-monogamia': {
      redirect: { to: '/relaciones-y-no-monogamias', statusCode: 301 },
    },
    '/servicios/psicologia-feminista': {
      redirect: { to: '/servicios/psicologa-feminista', statusCode: 301 },
    },
    '/servicios/estres-y-ansiedad': {
      redirect: { to: '/terapia-online', statusCode: 301 },
    },
    '/servicios/depresion': {
      redirect: { to: '/terapia-online', statusCode: 301 },
    },
    '/servicios/dependencia-emocional': {
      redirect: { to: '/terapia-online', statusCode: 301 },
    },
    '/servicios/otros': {
      redirect: { to: '/terapia-online', statusCode: 301 },
    },
    '/admin': { headers: { 'x-robots-tag': 'noindex' } },
    '/admin/**': { headers: { 'x-robots-tag': 'noindex' } },
  },

  runtimeConfig: {
    turnstile: {
      secretKey: process.env.TURNSTILE_SECRET_KEY,
    },
    resend: {
      apiKey: process.env.RESEND_API_KEY,
    },
    public: {
      turnstileSiteKey: process.env.TURNSTILE_SITE_KEY,
    },
  },

  app: {
    head: {
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        {
          name: 'msapplication-TileColor',
          content: '#da532c',
        },
        {
          name: 'theme-color',
          content: '#FFF7F0',
        },
      ],
      link: [
        {
          rel: 'manifest',
          href: '/site.webmanifest',
        },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/img/favicon/apple-touch-icon.png',
        },
        {
          rel: 'icon',
          type: 'icon',
          sizes: '32x32',
          href: '/img/favicon/favicon-32x32.png',
        },
        {
          rel: 'icon',
          type: 'icon',
          sizes: '16x16',
          href: '/img/favicon/favicon-16x16.png',
        },
      ],
      htmlAttrs: {
        lang: 'es',
      },
    },
  },

  modules: [
    '@nuxt/content',
    'nuxt-studio',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/eslint',
    '@nuxtjs/turnstile',
  ],
  nitro: {
    preset: 'cloudflare-module',
    prerender: {
      // https://nuxt.com/deploy/cloudflare#route-matching
      autoSubfolderIndex: false,
    },
    cloudflare: {
      // Merge/write bindings from the project's wrangler.jsonc into .output
      deployConfig: true,
      nodeCompat: true,
    },
  },

  // Modules
  content: {
    // Cloudflare Workers has no filesystem for the default SQLite content
    // database, so production is pointed at the D1 binding provisioned in
    // wrangler.jsonc (binding name "D1"). Local dev keeps the default
    // file-based SQLite database.
    database: {
      type: 'd1',
      bindingName: 'D1',
    },
    renderer: {
      anchorLinks: false,
    },
  },
  // Nuxt Studio — in-app CMS at /admin. Editors log in with GitHub and
  // commits land on the repo below; Cloudflare rebuilds on push.
  // Credentials come from env NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID / NUXT_STUDIO_AUTH_GITHUB_CLIENT_SECRET.
  studio: {
    route: '/admin',
    repository: {
      provider: 'github',
      owner: 'Jennifer-Drago',
      repo: 'dragopsicologia.com',
      branch: 'main',
      private: false,
    },
    i18n: {
      defaultLocale: 'es',
    },
  },
  fonts: {
    families: [
      {
        name: 'Manrope',
        provider: 'google',
        weights: [400, 500, 600, 700],
        styles: ['normal'],
      },
      {
        name: 'Cormorant Garamond',
        provider: 'google',
        weights: [400, 500, 600],
        styles: ['normal', 'italic'],
      },
    ],
  },
  icon: {
    mode: 'svg',
    collections: ['andrsrxn'],
    serverBundle: 'local',
    clientBundle: {
      icons: [
        'andrsrxn:apple',
        'andrsrxn:balance',
        'andrsrxn:butterfly',
        'andrsrxn:cloud-rain',
        'andrsrxn:compass',
        'andrsrxn:heart-handshake',
        'andrsrxn:heart-plus',
        'andrsrxn:lotus',
        'andrsrxn:mail',
        'andrsrxn:mail-heart',
        'andrsrxn:menu',
        'andrsrxn:message-dots',
        'andrsrxn:sparkles',
        'andrsrxn:warning-circle',
        'andrsrxn:waves',
      ],
    },
  },
  turnstile: {
    siteKey: process.env.TURNSTILE_SITE_KEY,
  },
  scripts: {
    globals: {
      myScript: [
        'https://challenges.cloudflare.com/turnstile/v0/api.js',
        {
          trigger: 'onNuxtReady',
        },
      ],
    },
  },
});
