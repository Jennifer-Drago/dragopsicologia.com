<template>
  <section class="cta-band">
    <div class="container">
      <div class="cta-band__panel">
        <div class="cta-band__copy">
          <AnchorTitle :id="id" class="cta-band__title">{{ title }}</AnchorTitle>
          <p class="cta-band__text">{{ text }}</p>
        </div>
        <div class="cta-band__actions">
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
withDefaults(
  defineProps<{
    id?: string;
    title?: string;
    text?: string;
    cta?: string;
    to?: string;
  }>(),
  {
    id: undefined,
    title: 'Estoy aquí para ayudarte.',
    text: 'Contacta conmigo y emprendamos junt@s el camino hacia tu bienestar.',
    cta: 'Contacta conmigo',
    to: '/contacto',
  }
);
</script>
