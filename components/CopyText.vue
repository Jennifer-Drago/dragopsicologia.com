<template>
  <p
    v-for="(paragraph, index) in paragraphs"
    :key="index"
    v-bind="$attrs"
  >{{ paragraph }}</p>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false });

const props = defineProps<{ text?: string | null }>();

const paragraphs = computed(() =>
  (props.text ?? '')
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
);
</script>
