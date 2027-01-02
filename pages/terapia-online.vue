<template>
  <div v-if="page">
    <PageHero v-if="page.hero" v-bind="page.hero" />
    <AppBreadcrumbs label="Terapia online" />
    <SectionsCardGrid v-if="page.motives" v-bind="page.motives" tone="paper" />
    <SectionsTextSection v-if="page.note" v-bind="page.note" tone="aqua" />
    <SectionsCardGrid
      v-if="page.functioning"
      v-bind="page.functioning"
      tone="cream"
    />
    <SectionsFaqSection v-if="page.faq" v-bind="page.faq" tone="paper" />
    <SectionsPricing id="tarifas" />
    <SectionsCardGrid v-if="page.areas" v-bind="page.areas" tone="paper" />
    <SectionsAboutTeaser v-if="page.about" v-bind="page.about" tone="cream" />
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
const { data: page } = await useAsyncData('terapiaOnline', () =>
  queryCollection('content').path('/terapia-online').first()
);

usePageSeo(page);
</script>
