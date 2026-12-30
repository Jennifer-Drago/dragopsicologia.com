<template>
  <section class="section" :class="`section--${tone}`">
    <div class="container">
      <div class="section-heading">
        <h2 class="section-title">{{ title }}</h2>
        <p v-if="text" class="section-lead">{{ text }}</p>
      </div>
      <div v-if="$slots.default" class="prose">
        <slot />
      </div>
      <NuxtLink
        v-if="action"
        :to="action.to"
        class="btn btn--outline text-section__action"
      >
        {{ action.label }}
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
type Action = { label: string; to: string };

withDefaults(
  defineProps<{
    title: string;
    text?: string;
    action?: Action;
    tone?: 'paper' | 'cream' | 'aqua';
  }>(),
  {
    text: '',
    action: undefined,
    tone: 'paper',
  }
);
</script>

<style scoped>
.text-section__action {
  margin-top: 1.5rem;
}
</style>
