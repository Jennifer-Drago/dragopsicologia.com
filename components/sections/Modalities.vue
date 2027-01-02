<template>
  <section class="section" :class="`section--${tone}`">
    <BrandMotifs :variant="`section-${tone}`" />
    <div class="container">
      <div class="section-heading">
        <AnchorTitle :id="id" class="section-title">{{ title }}</AnchorTitle>
      </div>
      <div class="pricing-grid">
        <article
          v-for="(item, index) in items"
          :key="index"
          class="pricing-card"
          :class="{ 'pricing-card--pink': index % 2 === 1 }"
        >
          <div class="modality-copy">
            <h3>{{ item.title }}</h3>
            <p class="modality-subtitle">{{ item.subtitle }}</p>
            <CopyText :text="item.text" class="pricing-card-text" />
          </div>
          <div class="modality-pricing">
            <p class="price-tag">{{ item.price }}</p>
            <p class="modality-duration">{{ item.duration }}</p>
          </div>
        </article>
      </div>
      <div v-if="note" class="modality-note">
        <CopyText :text="note" class="section-lead" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type Modality = {
  title: string;
  subtitle: string;
  text: string;
  price: string;
  duration: string;
};

withDefaults(
  defineProps<{
    id?: string;
    title: string;
    items: Modality[];
    note: string;
    tone?: 'paper' | 'cream' | 'aqua';
  }>(),
  {
    id: undefined,
    tone: 'paper',
  }
);
</script>

<style scoped>
.modality-copy {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.modality-copy h3 {
  color: var(--petrol);
  font-size: clamp(1.5rem, 2vw, 1.85rem);
  font-weight: 500;
  line-height: 1.15;
}

.modality-subtitle {
  color: var(--ink-soft);
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.modality-pricing {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.9rem;
  margin-top: auto;
}

.modality-duration {
  color: var(--ink-soft);
  font-size: 0.95rem;
}

.modality-note {
  padding-top: clamp(2rem, 4vw, 3rem);
}

.modality-note :deep(p + p) {
  margin-top: 0.85em;
}
</style>
