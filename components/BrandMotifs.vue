<template>
  <div
    class="section-motifs"
    :class="`section-motifs--${variant}`"
    aria-hidden="true"
  >
    <template v-if="variant === 'footer'">
      <svg
        class="section-motifs__art"
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M-80 240 C10 220 96 262 148 328 C200 394 290 440 400 424 C500 410 596 372 676 420 C726 450 760 488 780 540 L-80 540 Z"
          fill="#286778"
        />
        <path
          d="M1140 -70 C1120 20 1156 96 1228 136 C1300 176 1400 158 1470 90 L1470 -70 Z"
          fill="#38B8B0"
          opacity=".3"
        />
        <circle
          cx="1240"
          cy="270"
          r="64"
          fill="none"
          stroke="#F2B5C4"
          stroke-width="2"
          opacity=".22"
        />
        <path
          d="M890 470 C846 380 892 300 980 284 C1068 268 1148 330 1158 420 C1168 510 1098 560 1012 550 C944 542 906 510 890 470 Z"
          fill="#F2B5C4"
          opacity=".16"
        />
      </svg>
    </template>

    <template v-else-if="variant === 'page' || variant === 'service'">
      <OrganicBlob class="motif motif--pink" :variant="1" />
      <OrganicBlob class="motif motif--turquoise" :variant="2" />
      <OrganicBlob class="motif motif--sand" :variant="4" />
    </template>

    <template v-else-if="variant === 'section-paper'">
      <OrganicBlob class="motif motif--pink" :variant="1" />
      <OrganicBlob class="motif motif--turquoise" :variant="4" />
    </template>

    <template v-else-if="variant === 'section-cream'">
      <OrganicBlob class="motif motif--turquoise" :variant="2" />
      <OrganicBlob class="motif motif--pink" :variant="3" />
    </template>

    <template v-else-if="variant === 'section-aqua'">
      <OrganicBlob class="motif motif--pink" :variant="2" />
      <OrganicBlob class="motif motif--sand" :variant="4" />
    </template>

    <template v-else-if="variant === 'appointment'">
      <OrganicBlob class="motif motif--aqua" :variant="3" />
      <OrganicBlob class="motif motif--sand-soft" :variant="2" />
    </template>

    <template v-else-if="variant === 'pricing'">
      <OrganicBlob class="motif motif--pink" :variant="2" />
      <OrganicBlob class="motif motif--turquoise" :variant="3" />
      <OrganicBlob class="motif motif--sand" :variant="1" />
    </template>

    <template v-else-if="variant === 'error'">
      <OrganicBlob class="motif motif--sand" :variant="2" />
      <OrganicBlob class="motif motif--aqua" :variant="3" />
      <OrganicBlob class="motif motif--pink" :variant="1" />
      <OrganicBlob class="motif motif--turquoise" :variant="4" />
    </template>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  variant:
    | 'page'
    | 'service'
    | 'section-paper'
    | 'section-cream'
    | 'section-aqua'
    | 'appointment'
    | 'pricing'
    | 'footer'
    | 'error';
}>();
</script>
