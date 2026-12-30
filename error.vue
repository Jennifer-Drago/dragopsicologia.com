<template>
  <div class="error-page">
    <BrandMotifs variant="error" />
    <div class="error-card">
      <span class="error-icon" aria-hidden="true">
        <Icon name="andrsrxn:compass" />
      </span>
      <p class="error-code">error 404</p>
      <h2>Página no encontrada</h2>
      <NuxtLink to="/" class="btn btn--primary">Volver a inicio</NuxtLink>
    </div>
  </div>
</template>
