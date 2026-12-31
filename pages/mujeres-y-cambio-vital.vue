<template>
  <div v-if="page">
    <PageHero v-if="page.hero" v-bind="page.hero" />
    <AppBreadcrumbs :label="page.metaTitle || 'Mujeres y cambio vital'" />
    <SectionsCardGrid
      v-if="page.situations"
      v-bind="page.situations"
      tone="paper"
    />
    <SectionsTextSection v-if="page.change" v-bind="page.change" tone="cream" />
    <SectionsCardGrid v-if="page.themes" v-bind="page.themes" tone="paper" />
    <SectionsTextSection
      v-if="page.perspective"
      v-bind="page.perspective"
      tone="aqua"
    />
    <SectionsCardGrid v-if="page.process" v-bind="page.process" tone="cream" />
    <SectionsTextSection v-if="page.note" v-bind="page.note" tone="paper" />
    <SectionsFaqSection v-if="page.faq" v-bind="page.faq" tone="cream" />
    <SectionsCta
      v-if="page.cta"
      :title="page.cta.title"
      :text="page.cta.text"
      :cta="page.cta.action.label"
      :to="page.cta.action.to"
    />
  </div>
</template>

<script setup lang="ts">
const { data: page } = await useAsyncData('mujeres', () =>
  queryCollection('content').path('/mujeres-y-cambio-vital').first()
);

usePageSeo(page);
</script>
