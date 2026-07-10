<template>
  <div class="margin-bottom-24px-2">
    <content-renderer v-if="content" :value="content" />
  </div>
  <nuxt-link :to="link" class="button-color-1 w-button">Saber más</nuxt-link>
</template>

<script setup lang="ts">
import type { PageCollectionItemBase } from '@nuxt/content';

defineProps<{ content?: PageCollectionItemBase; link: string }>();
</script>
