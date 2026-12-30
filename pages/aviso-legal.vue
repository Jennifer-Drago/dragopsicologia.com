<template>
  <div>
    <section class="page-hero">
      <BrandMotifs variant="page" />
      <div class="container">
        <div class="page-hero-content">
          <h1 class="page-title">Aviso legal</h1>
        </div>
      </div>
    </section>

    <section class="section legal-section">
      <div class="container container--narrow">
        <div class="prose legal-content">
          <ContentRenderer :value="content || {}" :data="data" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { data: content } = useAsyncData('legal', () =>
  queryCollection('content').path('/aviso-legal').first()
);

useHead({
  title: () => content.value?.title || 'Aviso legal',
});

const data = computed(() => useAppConfig().globalConfig);
</script>
