<template>
  <div>
    <section class="page-hero">
      <BrandMotifs variant="service" />
      <div class="container service-hero-grid">
        <div class="service-hero-copy">
          <h1 class="page-title">{{ post?.title }}</h1>
        </div>
        <ServicesTheForm button-variant="green" />
      </div>
    </section>

    <section class="section section--paper">
      <div class="container container--narrow">
        <div class="prose">
          <ContentRenderer v-if="post" :value="post" />
        </div>
      </div>
    </section>

    <SectionsAppointment />
  </div>
</template>

<script setup lang="ts">
const route = useRoute();

const { data: post } = await useAsyncData(`service-${route.path}`, () =>
  queryCollection('content').path(route.path).first()
);

useHead({
  title: () => post.value?.title,
});
</script>
