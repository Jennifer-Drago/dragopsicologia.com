<template>
  <div v-if="page">
    <PageHero v-if="page.hero" v-bind="page.hero" />
    <AppBreadcrumbs label="Relaciones y no monogamias" />
    <SectionsCardGrid
      v-if="page.situations"
      v-bind="page.situations"
      tone="paper"
    />
    <SectionsTextSection
      v-if="page.philosophy"
      v-bind="page.philosophy"
      tone="cream"
    />
    <SectionsTextSection
      v-if="page.approach"
      v-bind="page.approach"
      tone="aqua"
    />
    <SectionsModalities
      v-if="page.modalities"
      v-bind="page.modalities"
      tone="paper"
    />
    <SectionsFaqSection v-if="page.faq" v-bind="page.faq" tone="paper" />
    <SectionsCta
      v-if="page.cta"
      :id="page.cta.id"
      :title="page.cta.title"
      :text="page.cta.text"
      :cta="page.cta.action.label"
      :to="page.cta.action.to"
      :links="page.cta.links"
    />
  </div>
</template>

<script setup lang="ts">
const { data: page } = await useAsyncData('relaciones', () =>
  queryCollection('content').path('/relaciones-y-no-monogamias').first()
);

usePageSeo(page);
</script>
