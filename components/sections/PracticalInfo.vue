<template>
  <section class="section" :class="`section--${tone}`">
    <BrandMotifs :variant="`section-${tone}`" />
    <div class="container">
      <div class="section-heading">
        <AnchorTitle :id="id" class="section-title">{{ title }}</AnchorTitle>
      </div>
      <dl class="practical-grid">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="practical-card"
          :class="cardTones[index % cardTones.length]"
        >
          <dt class="practical-value">{{ item.value }}</dt>
          <dd class="practical-label">{{ item.label }}</dd>
        </div>
      </dl>
      <div v-if="text" class="practical-note">
        <CopyText :text="text" class="section-lead" />
      </div>
      <AppButton
        v-if="action"
        :to="action.to"
        variant="outline"
        class="practical-action"
      >
        {{ action.label }}
      </AppButton>
    </div>
  </section>
</template>

<script setup lang="ts">
type Action = { label: string; to: string };
type InfoItem = { value: string; label: string };

const cardTones = ['', 'practical-card--pink', 'practical-card--aqua'] as const;

withDefaults(
  defineProps<{
    id?: string;
    title: string;
    items: InfoItem[];
    text?: string;
    action?: Action;
    tone?: 'paper' | 'cream' | 'aqua';
  }>(),
  {
    id: undefined,
    text: '',
    action: undefined,
    tone: 'paper',
  }
);
</script>

<style scoped>
.practical-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1rem, 2vw, 1.5rem);
  margin: 0;
}

.practical-card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: clamp(1.25rem, 2.5vw, 1.75rem);
  border: 1px solid rgba(41, 61, 73, 0.06);
  border-radius: var(--radius-lg);
  background: var(--card);
  box-shadow: var(--shadow-card);
}

.practical-card--pink {
  background: var(--pink);
}

.practical-card--aqua {
  background: var(--aqua-100);
}

.practical-label {
  margin: 0;
  color: var(--ink-soft);
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.45;
}

.practical-value {
  color: var(--petrol);
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 2.4vw, 2.35rem);
  font-weight: 500;
  line-height: 1.1;
}

.practical-note {
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
}

.practical-note :deep(p + p) {
  margin-top: 0.85em;
}

.practical-action {
  margin-top: 1.25rem;
}

@media (max-width: 760px) {
  .practical-grid {
    grid-template-columns: 1fr;
  }
}
</style>
