<template>
  <div v-if="page">
    <PageHero v-if="page.hero" v-bind="page.hero" />
    <SectionsTextSection v-if="page.intro" v-bind="page.intro" tone="paper" />
    <SectionsCardGrid v-if="page.topics" v-bind="page.topics" tone="cream" />
    <SectionsTextSection v-if="page.note" v-bind="page.note" tone="aqua" />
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
const { data: page } = await useAsyncData('relaciones', () =>
  queryCollection('content').path('/relaciones-y-no-monogamias').first()
);

useHead({
  title: page.value?.metaTitle || page.value?.title,
});

useSeoMeta({
  description: page.value?.description || '',
});
</script>
