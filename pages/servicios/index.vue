<template>
  <div>
    <section class="page-hero">
      <BrandMotifs variant="page" />
      <div class="container">
        <div class="page-hero-content">
          <h1 class="page-title">{{ page?.title }}</h1>
        </div>
      </div>
    </section>
    <SectionsServices hide-heading />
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
