<template>
  <NuxtLink v-if="to" :to="to" class="app-button" :class="classes">
    <slot />
  </NuxtLink>
  <button v-else :type="type" class="app-button" :class="classes">
    <slot />
  </button>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    to?: string;
    variant?: 'primary' | 'petrol' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    type?: 'button' | 'submit' | 'reset';
  }>(),
  {
    to: undefined,
    variant: 'primary',
    size: 'md',
    type: 'button',
  }
);

const classes = computed(() => [
  `app-button--${props.variant}`,
  props.size !== 'md' && `app-button--${props.size}`,
]);
</script>
