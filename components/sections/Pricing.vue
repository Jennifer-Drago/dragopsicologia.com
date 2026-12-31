<template>
  <section class="pricing-section">
    <BrandMotifs variant="pricing" />
    <div class="container">
      <div class="section-heading">
        <h2 class="section-title">Tarifas</h2>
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
            <h3>Terapia Pareja</h3>
          </div>
          <p class="price-tag">Online: 80€</p>
          <p class="pricing-card-text">
            Sesión de terapia de pareja o grupo de no-monogamia. Tienen una
            duración aproximada de 60 minutos.
          </p>
        </article>
      </div>

      <div class="pricing-info">
        <ContentRenderer :value="pricingSection || {}" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data: pricingSection } = useAsyncData('pricingSection', () =>
  queryCollection('sections').path('/sections/tarifas').first()
);
</script>
