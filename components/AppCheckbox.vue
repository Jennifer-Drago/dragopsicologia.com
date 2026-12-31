<template>
  <label class="checkbox-field" :for="id">
    <input
      :id="id"
      type="checkbox"
      class="checkbox checkbox-md"
      v-bind="$attrs"
    >
    <span><slot /></span>
  </label>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false });

defineProps<{ id: string }>();
</script>
