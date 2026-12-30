<template>
  <section class="pricing-section" :class="{ 'pricing-section--page': isPage }">
    <BrandMotifs variant="pricing" />
    <div class="container">
      <div class="section-heading">
        <component
          :is="isPage ? 'h1' : 'h2'"
          :class="isPage ? 'page-title' : 'section-title'"
        >
          {{ pricingPage?.title }}
        </component>
        <AppBreadcrumbs
          v-if="isPage"
          :label="pricingPage?.title || 'Tarifas'"
          class="breadcrumbs--inline"
        />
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
defineProps<{ isPage?: boolean }>();

const { data: pricingSection } = useAsyncData('pricingSection', () =>
  queryCollection('sections').path('/sections/tarifas').first()
);
const { data: pricingPage } = useAsyncData('pricingSectionPage', () =>
  queryCollection('content').path('/tarifas').first()
);
</script>
