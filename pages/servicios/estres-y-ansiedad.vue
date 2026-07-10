<template>
  <div>
    <ContentRenderer
      :value="content || {}"
      :components="{ PostHero, PostSplitSection }"
    />
    <SectionsAppointment />
  </div>
</template>

<script setup lang="ts">
import { PostHero, PostSplitSection } from '#components';
const { data: content } = await useAsyncData('service2', () =>
  queryCollection('content').path('/servicios/estres-y-ansiedad').first()
);
useHead({
  title: content.value?.metaTitle,
});
</script>
