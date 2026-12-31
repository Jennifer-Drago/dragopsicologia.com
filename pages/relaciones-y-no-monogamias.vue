<template>
  <div v-if="page">
    <PageHero v-if="page.hero" v-bind="page.hero" />
    <AppBreadcrumbs :label="page.metaTitle || 'Relaciones y no monogamias'" />
    <SectionsCardGrid
      v-if="page.situations"
      v-bind="page.situations"
      tone="paper"
    />
    <SectionsCardGrid v-if="page.topics" v-bind="page.topics" tone="cream" />
    <SectionsTextSection
      v-if="page.approach"
      v-bind="page.approach"
      tone="aqua"
    />
    <SectionsTextSection
      v-if="page.modality"
      v-bind="page.modality"
      tone="paper"
    />
    <SectionsFaqSection v-if="page.faq" v-bind="page.faq" tone="cream" />
    <SectionsCta
      v-if="page.cta"
      :id="page.cta.id"
      :title="page.cta.title"
      :text="page.cta.text"
      :cta="page.cta.action.label"
      :to="page.cta.action.to"
    />
  </div>
</template>

<script setup lang="ts">
const { data: page } = await useAsyncData('relaciones', () =>
  queryCollection('content').path('/relaciones-y-no-monogamias').first()
);

usePageSeo(page);
</script>
