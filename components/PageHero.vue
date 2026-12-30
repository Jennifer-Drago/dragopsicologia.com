<template>
  <section class="page-hero">
    <BrandMotifs variant="page" />
    <div class="container">
      <div class="page-hero-content">
        <h1 class="page-title">
          {{ title }}
          <template v-if="accent">
            <br ><em>{{ accent }}</em>
          </template>
        </h1>
        <p v-if="subtitle" class="page-lead">{{ subtitle }}</p>
        <div v-if="cta || secondaryCta" class="hero-actions">
          <NuxtLink v-if="cta" :to="cta.to" class="btn btn--primary">
            {{ cta.label }}
          </NuxtLink>
          <NuxtLink
            v-if="secondaryCta"
            :to="secondaryCta.to"
            class="btn btn--outline"
          >
            {{ secondaryCta.label }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type Action = { label: string; to: string };

defineProps<{
  title: string;
  accent?: string;
  subtitle?: string;
  cta?: Action;
  secondaryCta?: Action;
}>();
</script>
