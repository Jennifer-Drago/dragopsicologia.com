<template>
  <div v-if="page">
    <PageHero v-if="page.hero" v-bind="page.hero" />
    <AppBreadcrumbs label="Mujeres y cambio vital" />
    <SectionsTextSection
      v-if="page.recognition"
      v-bind="page.recognition"
      tone="paper"
      layout="prose"
    />
    <SectionsCardGrid v-if="page.change" v-bind="page.change" tone="cream" />
    <SectionsCardGrid v-if="page.themes" v-bind="page.themes" tone="paper" />
    <SectionsTextSection
      v-if="page.perspective"
      v-bind="page.perspective"
      tone="aqua"
      layout="prose"
    />
    <SectionsCardGrid v-if="page.process" v-bind="page.process" tone="cream" />
    <SectionsPracticalInfo
      v-if="page.practicalInfo"
      v-bind="page.practicalInfo"
      tone="paper"
    />
    <SectionsFaqSection v-if="page.faq" v-bind="page.faq" tone="paper" />
    <SectionsCta
      v-if="page.cta"
      :title="page.cta.title"
      :text="page.cta.text"
      :cta="page.cta.action.label"
      :to="page.cta.action.to"
      :links="page.cta.links"
    />
  </div>
</template>

<script setup lang="ts">
const { data: page } = await useAsyncData('mujeres', () =>
  queryCollection('content').path('/mujeres-y-cambio-vital').first()
);

usePageSeo(page);
</script>
