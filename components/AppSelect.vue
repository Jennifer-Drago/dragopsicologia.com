<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <select :id="id" class="select" v-bind="$attrs">
      <slot />
    </select>
  </div>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false });

defineProps<{
  id: string;
  label: string;
}>();
</script>
