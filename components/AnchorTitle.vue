<template>
  <component :is="tag" :id="id" class="anchor-title">
    <a v-if="id" :href="`#${id}`" class="anchor-title__link">
      <slot />
    </a>
    <slot v-else />
  </component>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    id?: string;
    tag?: 'h2' | 'h3';
  }>(),
  {
    id: undefined,
    tag: 'h2',
  }
);
</script>

<style scoped>
.anchor-title {
  scroll-margin-top: 10px;
}

.anchor-title__link {
  color: inherit;
  text-decoration: none;
}

.anchor-title__link:hover {
  text-decoration: underline;
  text-decoration-thickness: 0.06em;
  text-underline-offset: 0.14em;
}
</style>
