<template>
  <section class="page-hero">
    <BrandMotifs variant="page" />
    <div class="container">
      <div class="page-hero-content">
        <p v-if="eyebrow" class="page-eyebrow">{{ eyebrow }}</p>
        <h1 class="page-title">
          {{ title }}
          <template v-if="accent">
            <br ><em>{{ accent }}</em>
          </template>
        </h1>
        <CopyText v-if="subtitle" :text="subtitle" class="page-lead" />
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
        <p v-if="byline" class="page-byline">{{ byline }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type Action = { label: string; to: string };

defineProps<{
  title: string;
  eyebrow?: string;
  accent?: string;
  subtitle?: string;
  byline?: string;
  cta?: Action;
  secondaryCta?: Action;
}>();
</script>
