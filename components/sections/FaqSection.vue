<template>
  <section class="section" :class="`section--${tone}`">
    <BrandMotifs :variant="`section-${tone}`" />
    <div class="container">
      <div class="section-heading">
        <AnchorTitle :id="id" class="section-title">{{ title }}</AnchorTitle>
        <p v-if="subtitle" class="section-lead">{{ subtitle }}</p>
      </div>
      <div class="faq-list">
        <details
          v-for="(item, index) in items"
          :key="index"
          class="collapse faq-item bg-base-100 border border-base-300"
          :class="faqTones[index % faqTones.length]"
          :name="accordionName"
        >
          <summary class="collapse-title font-semibold faq-question">
            {{ item.question }}
          </summary>
          <div class="collapse-content text-sm faq-answer">
            <CopyText :text="item.answer" />
          </div>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const faqTones = ['', 'faq-item--pink', 'faq-item--aqua'] as const;
const accordionName = useId();

withDefaults(
  defineProps<{
    id?: string;
    title: string;
    subtitle?: string;
    items: { question: string; answer: string }[];
    tone?: 'paper' | 'cream' | 'aqua';
  }>(),
  {
    id: undefined,
    subtitle: '',
    tone: 'paper',
  }
);
</script>

<style scoped>
.faq-list {
  display: grid;
  gap: 0.75rem;
  max-width: 52rem;
}

.faq-item {
  border: 1px solid rgba(41, 61, 73, 0.08);
  border-radius: var(--radius-md);
  background: var(--card);
  box-shadow: var(--shadow-card);
}

.faq-item--pink {
  background: var(--pink-soft);
}

.faq-item--aqua {
  background: var(--aqua-100);
}

.faq-question {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.15rem 1.35rem;
  color: var(--petrol);
  font-weight: 600;
  line-height: 1.45;
  cursor: pointer;
  list-style: none;
}

.faq-question::-webkit-details-marker {
  display: none;
}

.faq-question::after {
  content: '+';
  flex: 0 0 auto;
  color: var(--turquoise-dark);
  font-size: 1.35rem;
  font-weight: 400;
  line-height: 1;
}

.faq-item[open] .faq-question::after {
  content: '−';
}

.faq-answer {
  padding-inline: 1.35rem;
  color: var(--ink-soft);
  font-size: 0.98rem;
  line-height: 1.65;
}

.faq-answer :deep(p) {
  margin: 0;
}

.faq-answer :deep(p + p) {
  margin-top: 0.65rem;
}
</style>
