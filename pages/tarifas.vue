<template>
  <SectionsPricing :is-page="true" />
</template>

<script setup lang="ts">
const { data: page } = useAsyncData('pricingPage', () =>
  queryCollection('content').path('/tarifas').first()
);

useHead({
  title: page.value?.title,
});
</script>
