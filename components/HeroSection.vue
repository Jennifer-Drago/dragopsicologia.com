<template>
  <section class="hero">
    <svg
      class="hero-clip-defs"
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath :id="clipId" clipPathUnits="objectBoundingBox">
          <path :d="photoClipPath" />
        </clipPath>
      </defs>
    </svg>

    <div class="container hero-grid">
      <div class="hero-copy">
        <h1 class="hero-title">
          {{ title1 }}
          <template v-if="title2">
            <br ><em class="hero-accent">{{ title2 }}</em>
          </template>
        </h1>
        <CopyText v-if="subtitle" :text="subtitle" class="hero-subtitle" />
        <div class="hero-actions">
          <AppButton :to="ctaTo" variant="primary" size="lg">
            {{ cta }}
          </AppButton>
          <ContactLinks v-if="showContact" />
        </div>
        <p v-if="byline" class="hero-byline">{{ byline }}</p>
      </div>

      <div class="hero-media">
        <OrganicBlob class="hero-backdrop" :variant="2" />
        <OrganicBlob class="hero-backdrop-line" :variant="1" />
        <figure class="hero-photo">
          <div
            class="hero-photo-shape"
            :style="{ clipPath: `url(#${clipId})` }"
          >
            <slot name="photo" />
          </div>
        </figure>
        <OrganicBlob class="hero-shape hero-shape--pink" :variant="1" />
        <OrganicBlob class="hero-shape hero-shape--mandarin" :variant="3" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const clipId = useId();

// Original 1000x1000 blob path, rotated 180° around (500, 500), then normalized
// to its bounding box for clipPathUnits="objectBoundingBox".
const sourcePhotoPath =
  'M835,650 Q858,800 712.5,841.5 Q567,883 451,834.5 Q335,786 270.5,696.5 Q206,607 194,495.5 Q182,384 270,319.5 Q358,255 465,173.5 Q572,92 691.5,165.5 Q811,239 811.5,369.5 Q812,500 835,650 Z';

const rotatedBounds = {
  minX: 161.8626,
  minY: 139.364,
  width: 645.5774,
  height: 729.9865,
};

const photoClipPath = (() => {
  const tokens = sourcePhotoPath.match(/[a-zA-Z]|-?\d*\.?\d+/g) ?? [];
  let isX = true;

  return tokens
    .map((token) => {
      if (/^[a-zA-Z]$/.test(token)) {
        isX = true;
        return token;
      }
      const rotated = 1000 - Number(token);
      const normalized = isX
        ? (rotated - rotatedBounds.minX) / rotatedBounds.width
        : (rotated - rotatedBounds.minY) / rotatedBounds.height;
      isX = !isX;
      return String(Number(normalized.toFixed(4)));
    })
    .join(' ');
})();

withDefaults(
  defineProps<{
    title1?: string;
    title2?: string;
    subtitle?: string;
    byline?: string;
    cta?: string;
    ctaTo?: string;
    showContact?: boolean;
  }>(),
  {
    title1: '',
    title2: '',
    subtitle: '',
    byline: '',
    cta: '',
    ctaTo: '/contacto',
    showContact: false,
  }
);

defineSlots<{
  photo: () => unknown;
}>();
</script>
