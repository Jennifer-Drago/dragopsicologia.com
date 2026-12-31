<template>
  <section class="section" :class="`section--${tone}`">
    <BrandMotifs :variant="`section-${tone}`" />
    <div class="container">
      <div class="section-heading">
        <AnchorTitle :id="id" class="section-title">{{ title }}</AnchorTitle>
        <p v-if="text" class="section-lead">{{ text }}</p>
      </div>
      <ul v-if="items?.length" class="text-section__list">
        <li v-for="(item, index) in items" :key="index">{{ item }}</li>
      </ul>
      <div v-if="$slots.default" class="prose">
        <slot />
      </div>
      <AppButton
        v-if="action"
        :to="action.to"
        variant="outline"
        class="text-section__action"
      >
        {{ action.label }}
      </AppButton>
    </div>
  </section>
</template>

<script setup lang="ts">
type Action = { label: string; to: string };

withDefaults(
  defineProps<{
    id?: string;
    title: string;
    text?: string;
    items?: string[];
    action?: Action;
    tone?: 'paper' | 'cream' | 'aqua';
  }>(),
  {
    id: undefined,
    text: '',
    items: undefined,
    action: undefined,
    tone: 'paper',
  }
);
</script>

<style scoped>
.text-section__list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  gap: 0.55rem 1.5rem;
  max-width: 58rem;
}

.text-section__list li {
  position: relative;
  padding-left: 1.25rem;
  color: var(--ink);
  font-size: 1rem;
  line-height: 1.5;
}

.text-section__list li::before {
  content: '';
  position: absolute;
  top: 0.55em;
  left: 0;
  width: 0.45rem;
  height: 0.45rem;
  border-radius: var(--radius-pill);
  background: var(--turquoise-dark);
}

.text-section__action {
  margin-top: 1.5rem;
}
</style>
