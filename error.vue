<template>
  <div class="error-page">
    <BrandMotifs variant="error" />
    <div class="error-card">
      <span class="error-icon" aria-hidden="true">
        <Icon name="andrsrxn:compass" />
      </span>
      <p class="error-code">error 404</p>
      <h1 class="error-title">Página no encontrada</h1>
      <AppButton to="/" variant="primary">Volver a inicio</AppButton>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Página no encontrada - Drago Psicología',
  meta: [{ name: 'robots', content: 'noindex' }],
});
</script>
