<template>
  <section class="pricing-section">
    <BrandMotifs variant="pricing" />
    <div class="container">
      <div class="section-heading">
        <AnchorTitle :id="id" class="section-title">
          Tarifas de terapia psicológica online
        </AnchorTitle>
      </div>

      <div class="pricing-grid">
        <article class="pricing-card">
          <div class="pricing-card-head">
            <span class="icon-badge" aria-hidden="true">
              <Icon name="andrsrxn:lotus" />
            </span>
            <h3>Terapia individual online</h3>
          </div>
          <p class="price-tag">60 €</p>
          <p class="pricing-duration">50 minutos</p>
          <p class="pricing-card-text">
            Atención psicológica individual para personas adultas.
          </p>
          <AppButton to="/contacto" variant="outline">
            Solicitar cita
          </AppButton>
        </article>

        <article class="pricing-card pricing-card--pink">
          <div class="pricing-card-head">
            <span class="icon-badge icon-badge--pink" aria-hidden="true">
              <Icon name="andrsrxn:heart-handshake" />
            </span>
            <h3>Sesiones conjuntas en no monogamias</h3>
          </div>
          <p class="price-tag">80 €</p>
          <p class="pricing-duration">60 minutos</p>
          <p class="pricing-card-text">
            Atención a personas vinculadas entre sí, previa valoración de esta
            modalidad.
          </p>
          <AppButton to="/relaciones-y-no-monogamias" variant="outline">
            Más información
          </AppButton>
        </article>
      </div>

      <p class="pricing-tax">
        Precios finales. Los servicios de asistencia psicológica están exentos
        de IVA.
      </p>

      <div class="pricing-info">
        <ContentRenderer :value="pricingSection || {}" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ id?: string }>(), { id: undefined });

const { data: pricingSection } = useAsyncData('pricingSection', () =>
  queryCollection('sections').path('/sections/tarifas').first()
);
</script>

<style scoped>
.pricing-tax {
  margin-top: 1rem;
  color: var(--ink-soft);
  font-size: 0.9rem;
  line-height: 1.5;
}

.pricing-duration {
  color: var(--ink-soft);
  font-size: 0.95rem;
  line-height: 1.4;
}
</style>
