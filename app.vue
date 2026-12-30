<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const { seo, globalConfig } = useAppConfig();

const siteUrl = globalConfig.siteUrl.replace(/\/$/, '');

const OG_ROUTES = new Set([
  '/',
  '/mujeres-y-cambio-vital',
  '/terapia-online',
  '/relaciones-y-no-monogamias',
  '/sobremi',
  '/contacto',
  '/tarifas',
  '/gracias',
  '/aviso-legal',
  '/politica-de-cookies',
  '/politica-de-privacidad',
]);

const ogImage = computed(() => {
  const path = route.path.replace(/\/+$/, '') || '/';
  const file = OG_ROUTES.has(path)
    ? path === '/'
      ? 'home'
      : path.slice(1)
    : 'home';
  return `${siteUrl}/img/og/${file}.png`;
});

useHead({ titleTemplate: `%s - ${seo?.siteName}` });

useSeoMeta({
  ogSiteName: seo.siteName,
  twitterCard: 'summary_large_image',
  ogImage: () => ogImage.value,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterImage: () => ogImage.value,
});
</script>
