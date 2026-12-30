<template>
  <div v-if="page">
    <PageHero v-if="page.hero" v-bind="page.hero" />
    <SectionsTextSection v-if="page.intro" v-bind="page.intro" tone="paper" />
    <SectionsCardGrid v-if="page.themes" v-bind="page.themes" tone="cream" />
    <SectionsTextSection
      v-if="page.perspective"
      v-bind="page.perspective"
      tone="aqua"
    />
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

useHead({
  title: page.value?.metaTitle || page.value?.title,
});

useSeoMeta({
  description: page.value?.description || '',
});
</script>
