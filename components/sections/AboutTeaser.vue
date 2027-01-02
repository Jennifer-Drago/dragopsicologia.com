<template>
  <section class="section" :class="`section--${tone}`">
    <BrandMotifs :variant="`section-${tone}`" />
    <div class="container">
      <article class="contact-card about-teaser">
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
          <div class="about-teaser__heading">
            <AnchorTitle :id="id" class="section-title">{{ title }}</AnchorTitle>
            <p v-if="name" class="about-name">{{ name }}</p>
          </div>
        </div>
        <div v-if="text" class="about-copy">
          <CopyText :text="text" />
        </div>
        <AppButton
          v-if="action"
          :to="action.to"
          variant="outline"
          class="about-teaser__action"
        >
          {{ action.label }}
        </AppButton>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
type Action = { label: string; to: string };

withDefaults(
  defineProps<{
    id?: string;
    title: string;
    name?: string;
    text?: string;
    action?: Action;
    tone?: 'paper' | 'cream' | 'aqua';
  }>(),
  {
    id: undefined,
    name: '',
    text: '',
    action: undefined,
    tone: 'paper',
  }
);
</script>

<style scoped>
.about-teaser {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-width: 52rem;
}

.about-teaser__heading {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.about-teaser .about-name {
  color: var(--petrol);
  font-size: clamp(1.25rem, 1.8vw, 1.55rem);
}

.about-teaser__action {
  align-self: flex-start;
}
</style>
