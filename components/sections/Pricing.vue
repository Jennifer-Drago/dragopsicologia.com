<template>
  <section class="pricing-section">
    <BrandMotifs variant="pricing" />
    <div class="container">
      <div class="section-heading">
        <AnchorTitle :id="id" class="section-title">Tarifas</AnchorTitle>
      </div>

      <div class="pricing-grid">
        <article class="pricing-card">
          <div class="pricing-card-head">
            <span class="icon-badge" aria-hidden="true">
              <Icon name="andrsrxn:lotus" />
            </span>
            <h3>Terapia individual</h3>
          </div>
          <p class="price-tag">Online: 60€</p>
          <p class="pricing-card-text">
            Las sesiones individuales tienen una duración aproximada de 50
            minutos.
          </p>
        </article>

        <article class="pricing-card pricing-card--pink">
          <div class="pricing-card-head">
            <span class="icon-badge icon-badge--pink" aria-hidden="true">
              <Icon name="andrsrxn:heart-handshake" />
            </span>
            <h3>Sesión conjunta o de grupo</h3>
          </div>
          <p class="price-tag">Online: 80€</p>
          <p class="pricing-card-text">
            Sesión conjunta o de grupo de no monogamia, cuando se acuerda
            previamente y el caso lo requiere. Duración aproximada de 60
            minutos.
          </p>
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
</style>
