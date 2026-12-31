<template>
  <section class="section" :class="`section--${tone}`">
    <BrandMotifs :variant="`section-${tone}`" />
    <div class="container">
      <div class="section-heading">
        <AnchorTitle :id="id" class="section-title">{{ title }}</AnchorTitle>
        <p v-if="subtitle" class="section-lead">{{ subtitle }}</p>
      </div>
      <component
        :is="numbered ? 'ol' : 'ul'"
        class="services-grid"
        :class="`services-grid--cols-${columns}`"
      >
        <li
          v-for="(item, index) in items"
          :key="index"
          class="service-card"
          :class="cardTones[index % cardTones.length]"
        >
          <div class="service-body">
            <div class="service-copy">
              <span v-if="numbered" class="service-step" aria-hidden="true">
                {{ index + 1 }}
              </span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
              <ul v-if="item.items?.length" class="service-sublist">
                <li v-for="(subitem, subindex) in item.items" :key="subindex">
                  {{ subitem }}
                </li>
              </ul>
            </div>
          </div>
        </li>
      </component>
    </div>
  </section>
</template>

<script setup lang="ts">
const cardTones = ['', 'service-card--pink', 'service-card--aqua'] as const;

withDefaults(
  defineProps<{
    id?: string;
    title: string;
    subtitle?: string;
    items: { title: string; text: string; items?: string[] }[];
    numbered?: boolean;
    columns?: 2 | 3;
    tone?: 'paper' | 'cream' | 'aqua';
  }>(),
  {
    id: undefined,
    subtitle: '',
    numbered: false,
    columns: 3,
    tone: 'cream',
  }
);
</script>

<style scoped>
.service-step {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  margin-bottom: 0.65rem;
  border-radius: var(--radius-pill);
  background: var(--aqua-100);
  color: var(--petrol);
  font-size: 0.95rem;
  font-weight: 700;
}

.service-card--aqua .service-step {
  background: var(--pink);
  color: var(--ink);
}

.service-sublist {
  display: grid;
  gap: 0.3rem;
  margin-top: 0.75rem;
  padding-left: 1.1rem;
  list-style: disc;
  color: var(--ink);
  font-size: 0.93rem;
  line-height: 1.5;
}

.service-sublist li::marker {
  color: var(--turquoise-dark);
}
</style>
