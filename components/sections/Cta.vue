<template>
  <section class="cta-band">
    <div class="container">
      <div class="cta-band__panel">
        <div class="cta-band__copy">
          <AnchorTitle :id="id" class="cta-band__title">{{ title }}</AnchorTitle>
          <CopyText v-if="text" :text="text" class="cta-band__text" />
          <ul v-if="links?.length" class="cta-band__links">
            <li v-for="link in links" :key="link.to">
              <NuxtLink :to="link.to" class="cta-band__link">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div v-if="cta" class="cta-band__actions">
          <AppButton :to="to" variant="petrol">{{ cta }}</AppButton>
        </div>
        <OrganicBlob
          class="cta-band__blob cta-band__blob--turquoise"
          :variant="2"
        />
        <OrganicBlob class="cta-band__blob cta-band__blob--pink" :variant="1" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type Link = { label: string; to: string };

withDefaults(
  defineProps<{
    id?: string;
    title?: string;
    text?: string;
    links?: Link[];
    cta?: string;
    to?: string;
  }>(),
  {
    id: undefined,
    title: 'Estoy aquí para ayudarte.',
    text: '',
    links: undefined,
    cta: 'Contacta conmigo',
    to: '/contacto',
  }
);
</script>

<style scoped>
.cta-band__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin-top: 1.25rem;
  padding: 0;
  list-style: none;
}

.cta-band__link {
  color: var(--ink);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.cta-band__link:hover {
  color: var(--petrol);
}

@media (max-width: 720px) {
  .cta-band__links {
    flex-direction: column;
    gap: 0.5rem;
  }
}
</style>
