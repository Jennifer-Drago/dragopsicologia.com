<template>
  <div>
    <section class="page-hero">
      <BrandMotifs variant="page" />
      <div class="container">
        <div class="page-hero-content">
          <h1 class="page-title">{{ content?.title }}</h1>
        </div>
      </div>
    </section>

    <AppBreadcrumbs :label="content?.title || 'Política de Privacidad'" />

    <section class="section legal-section">
      <div class="container container--narrow">
        <div class="prose legal-content">
          <ContentRenderer :value="content || {}" :data="data" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { data: content } = await useAsyncData('politicaDePrivacidad', () =>
  queryCollection('content').path('/politica-de-privacidad').first()
);

usePageSeo(content, { noindex: true });

const data = computed(() => useAppConfig().globalConfig);
</script>
