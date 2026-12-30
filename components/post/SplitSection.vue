<template>
  <section class="split-section">
    <div class="container split-layout">
      <template v-if="alignText === 'right'">
        <div class="split-media">
          <OrganicBlob class="split-media-blob" :variant="3" />
          <slot name="image" />
        </div>
        <div class="prose">
          <slot />
        </div>
      </template>

      <template v-else>
        <div class="prose">
          <slot />
        </div>
        <div class="split-media">
          <OrganicBlob class="split-media-blob" :variant="3" />
          <slot name="image" />
        </div>
      </template>
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    alignText?: 'right' | 'left';
  }>(),
  {
    alignText: 'right',
  }
);

defineSlots<{
  default: () => unknown;
  image: () => unknown;
}>();
</script>
