<template>
  <section class="post-hero">
    <BrandMotifs variant="service" />
    <div class="container post-hero-grid">
      <div class="post-hero-copy">
        <h1 class="page-title">{{ title }}</h1>
      </div>
      <div class="post-hero-media">
        <slot name="image" />
      </div>
    </div>
  </section>

  <section class="post-intro-section">
    <div class="container post-intro-grid">
      <div class="prose">
        <slot />
      </div>
      <ServicesTheForm />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
}>();

defineSlots<{
  default: () => unknown;
  image: () => unknown;
}>();
</script>
