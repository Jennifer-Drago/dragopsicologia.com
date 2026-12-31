<template>
  <section class="section appointment">
    <BrandMotifs variant="appointment" />
    <div class="container">
      <div class="section-heading">
        <h2 class="section-title">{{ title }}</h2>
      </div>

      <div class="appointment-grid">
        <div class="about-card">
          <div class="about-header">
            <img
              src="~/assets/img/62ed56cc3da29eeedcfded2a_profilePicture.jpg"
              width="84"
              height="84"
              sizes="84px"
              alt="Jennifer Drago, psicóloga"
              class="about-photo"
              loading="lazy"
              decoding="async"
            >
            <h3 class="about-name">{{ name }}</h3>
          </div>
          <div class="about-copy">
            <p v-for="(paragraph, index) in paragraphs" :key="index">
              <strong v-if="index === 0">{{ paragraph }}</strong>
              <template v-else>{{ paragraph }}</template>
            </p>
          </div>
        </div>

        <ServicesTheForm />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    name?: string;
    paragraphs?: string[];
  }>(),
  {
    title: 'Reserva tu sesión',
    name: 'Jennifer Drago',
    paragraphs: () => [],
  }
);
</script>
