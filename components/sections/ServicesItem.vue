<template>
  <li
    class="service-card"
    :class="[
      tone !== 'default' && `service-card--${tone}`,
      wide && 'service-card--wide',
    ]"
  >
    <figure class="service-media" :class="{ 'service-media--blend': blend }">
      <slot name="media" />
    </figure>
    <div class="service-body">
      <span
        class="icon-badge"
        :class="{ 'icon-badge--pink': tone === 'pink' }"
        aria-hidden="true"
      >
        <Icon :name="icon" />
      </span>
      <div class="service-copy">
        <ContentRenderer v-if="content" :value="content" />
      </div>
      <NuxtLink
        :to="link"
        class="btn btn--outline btn--sm"
        :aria-label="`Saber más sobre ${title}`"
      >
        Saber más
      </NuxtLink>
    </div>
  </li>
</template>

<script setup lang="ts">
import type { PageCollectionItemBase } from '@nuxt/content';

withDefaults(
  defineProps<{
    content?: PageCollectionItemBase;
    link: string;
    icon: string;
    title: string;
    tone?: 'default' | 'pink' | 'aqua';
    wide?: boolean;
    blend?: boolean;
  }>(),
  {
    content: undefined,
    tone: 'default',
    wide: false,
    blend: false,
  }
);
</script>
