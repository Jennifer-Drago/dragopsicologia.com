<template>
  <section class="section" :class="`section--${tone}`">
    <BrandMotifs :variant="`section-${tone}`" />
    <div v-if="layout === 'prose'" class="container about-layout">
      <div class="about-heading">
        <AnchorTitle :id="id" class="section-title">{{ title }}</AnchorTitle>
      </div>
      <div class="prose about-bio text-section__prose">
        <CopyText v-if="text" :text="text" />
        <ol
          v-if="items?.length && numbered"
          class="text-section__list text-section__list--numbered"
        >
          <li v-for="(item, index) in items" :key="index">{{ item }}</li>
        </ol>
        <ul v-else-if="items?.length" class="text-section__list">
          <li v-for="(item, index) in items" :key="index">{{ item }}</li>
        </ul>
        <div v-if="$slots.default">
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
    </div>
    <div v-else class="container">
      <div class="section-heading">
        <AnchorTitle :id="id" class="section-title">{{ title }}</AnchorTitle>
        <CopyText v-if="text" :text="text" class="section-lead" />
      </div>
      <ol
        v-if="items?.length && numbered"
        class="text-section__list text-section__list--numbered"
      >
        <li v-for="(item, index) in items" :key="index">{{ item }}</li>
      </ol>
      <ul v-else-if="items?.length" class="text-section__list">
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
    numbered?: boolean;
    action?: Action;
    tone?: 'paper' | 'cream' | 'aqua';
    layout?: 'default' | 'prose';
  }>(),
  {
    id: undefined,
    text: '',
    items: undefined,
    numbered: false,
    action: undefined,
    tone: 'paper',
    layout: 'default',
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

.text-section__list--numbered {
  gap: 0.75rem;
  padding-left: 1.35rem;
  list-style: decimal;
}

.text-section__list--numbered li {
  padding-left: 0.25rem;
}

.text-section__list--numbered li::before {
  display: none;
}

.text-section__list--numbered li::marker {
  color: var(--turquoise-dark);
  font-weight: 700;
}

.text-section__action {
  margin-top: 1.5rem;
}

.text-section__prose :deep(.app-button) {
  margin-top: 1.5rem;
}
</style>
