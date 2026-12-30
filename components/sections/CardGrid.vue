<template>
  <section class="section" :class="`section--${tone}`">
    <div class="container">
      <div class="section-heading">
        <h2 class="section-title">{{ title }}</h2>
        <p v-if="subtitle" class="section-lead">{{ subtitle }}</p>
      </div>
      <ul class="services-grid">
        <li v-for="(item, index) in items" :key="index" class="service-card">
          <div class="service-body">
            <div class="service-copy">
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string;
    subtitle?: string;
    items: { title: string; text: string }[];
    tone?: 'paper' | 'cream' | 'aqua';
  }>(),
  {
    subtitle: '',
    tone: 'cream',
  }
);
</script>
