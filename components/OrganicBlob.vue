<template>
  <svg
    class="organic-blob"
    :viewBox="blobs[variant].viewBox"
    aria-hidden="true"
    focusable="false"
    :style="{ aspectRatio: blobs[variant].ratio }"
  >
    <path :d="blobs[variant].d" fill="currentColor" />
  </svg>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 1 | 2 | 3 | 4;
  }>(),
  {
    variant: 1,
  }
);

const path3 =
  'M829 624q-33 124-152 165t-243.5 41.5q-124.5.5-264-79.5t-99-236.5Q111 358 188 225.5T420.5 80Q576 67 721 130t143 216.5Q862 500 829 624Z';

const blobs: Record<
  1 | 2 | 3 | 4,
  { viewBox: string; ratio: number; d: string }
> = {
  1: {
    viewBox: '192.3 180.7 708.5 568.2',
    ratio: 708.5 / 568.2,
    d: 'M839.5 607Q714 714 607 737.5T394.5 736q-105.5-25-134-130.5T198 332q-34-168 134-149.5t269 67Q702 298 833.5 399t6 208Z',
  },
  2: {
    viewBox: '210.8 183.6 720.7 644.5',
    ratio: 720.7 / 644.5,
    d: 'M841 602Q704 704 602 771.5T343.5 826Q187 813 215 656.5T249.5 378Q256 256 378 233t290.5-46.5q168.5-23.5 239 145T841 602Z',
  },
  3: {
    viewBox: '61.4 77.8 802.6 752.7',
    ratio: 802.6 / 752.7,
    d: path3,
  },
  4: {
    viewBox: '99.7 66.9 748.9 757.5',
    ratio: 748.9 / 757.5,
    d: 'M834.5,608Q797,716,703,776.5Q609,837,505,821Q401,805,292,767.5Q183,730,130.5,615Q78,500,115,373.5Q152,247,268,194.5Q384,142,519,83.5Q654,25,701,172.5Q748,320,810,410Q872,500,834.5,608Z',
  },
};
</script>
