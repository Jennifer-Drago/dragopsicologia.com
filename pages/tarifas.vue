<template>
  <SectionsPricing :is-page="true" />
</template>

<script setup lang="ts">
const { data: page } = await useAsyncData('pricingPage', () =>
  queryCollection('content').path('/tarifas').first()
);

useHead({
  title: page.value?.title,
});
</script>
