<template>
  <div class="layout">
    <a href="#contenido" class="skip-link">Saltar al contenido</a>
    <TheHeader />
    <main id="contenido"><slot /></main>
    <TheFooter />
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}
</style>
