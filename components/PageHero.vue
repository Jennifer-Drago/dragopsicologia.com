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
          <AppButton v-if="cta" :to="cta.to" variant="primary">
            {{ cta.label }}
          </AppButton>
          <AppButton
            v-if="secondaryCta"
            :to="secondaryCta.to"
            variant="outline"
          >
            {{ secondaryCta.label }}
          </AppButton>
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
