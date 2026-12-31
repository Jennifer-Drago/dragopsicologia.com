<template>
  <AnchorTitle :id="id">
    <slot />
  </AnchorTitle>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    id?: string;
  }>(),
  {
    id: undefined,
  }
);
</script>
