<template>
  <div>
    <SectionsServices />
    <SectionsAppointment />
    <SectionsPricing />
  </div>
</template>

<script setup lang="ts">
const { data: page } = await useAsyncData('servicePage', () =>
  queryCollection('content').path('/servicios').first()
);

useHead({
  title: page.value?.title,
});
</script>
