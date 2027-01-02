<template>
  <div v-if="page">
    <PageHero v-if="page.hero" v-bind="page.hero" />
    <AppBreadcrumbs label="Perspectiva de género" />
    <SectionsTextSection
      v-if="page.whatIs"
      v-bind="page.whatIs"
      tone="paper"
      layout="prose"
    />
    <SectionsTextSection
      v-if="page.howApplied"
      v-bind="page.howApplied"
      tone="cream"
      layout="prose"
    />
    <SectionsTextSection
      v-if="page.exclusively"
      v-bind="page.exclusively"
      tone="aqua"
      layout="prose"
    />
    <SectionsTextSection
      v-if="page.feminist"
      v-bind="page.feminist"
      tone="paper"
      layout="prose"
    />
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
const { data: page } = await useAsyncData('perspectivaGenero', () =>
  queryCollection('content').path('/servicios/psicologa-feminista').first()
);

usePageSeo(page);
</script>
