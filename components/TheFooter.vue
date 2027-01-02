<template>
  <footer class="site-footer on-dark">
    <BrandMotifs variant="footer" />
    <div class="container footer-inner">
      <div class="footer-cta">
        <h2 class="footer-cta-title">Reserva tu sesión</h2>
        <AppButton to="/contacto" variant="primary">
          Contacta conmigo
        </AppButton>
      </div>

      <div class="footer-top">
        <div class="footer-brand">
          <NuxtLink
            to="/"
            class="footer-brand-link"
            aria-label="Drago Psicología — Inicio"
          >
            <span class="footer-logo-plate">
              <img
                src="~/assets/img/62aa145b82827a6d64c6b7e6_marca_basica_horizontal.svg"
                width="264"
                height="91"
                alt=""
              >
            </span>
          </NuxtLink>
          <p class="footer-tagline">
            Psicología online para mujeres en procesos de cambio vital.
          </p>
          <ContactLinks vertical icons class="footer-contact" />
        </div>

        <nav class="footer-nav" aria-label="Servicios">
          <span class="footer-heading">Servicios</span>
          <div class="footer-links">
            <NuxtLink
              v-for="page in serviceLinks"
              :key="page.link"
              :to="page.link"
              class="footer-link"
              :aria-current="isCurrent(page.link) ? 'page' : undefined"
            >
              {{ page.title }}
            </NuxtLink>
          </div>
        </nav>

        <nav class="footer-nav" aria-label="Información">
          <span class="footer-heading">Información</span>
          <div class="footer-links">
            <NuxtLink
              v-for="page in infoLinks"
              :key="page.link"
              :to="page.link"
              class="footer-link"
              :aria-current="isCurrent(page.link) ? 'page' : undefined"
            >
              {{ page.title }}
            </NuxtLink>
          </div>
        </nav>

        <nav class="footer-legal" aria-label="Información legal">
          <span class="footer-heading">Legal</span>
          <div class="footer-links">
            <NuxtLink
              v-for="page in legalLinks"
              :key="page.link"
              :to="page.link"
              class="footer-link"
              :aria-current="isCurrent(page.link) ? 'page' : undefined"
            >
              {{ page.title }}
            </NuxtLink>
          </div>
        </nav>
      </div>

      <div class="footer-bottom">
        <p>Jennifer Drago · Psicóloga sanitaria</p>
        <p>© 2027 Drago Psicología</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const router = useRouter();
const { links } = useAppConfig();

const serviceLinks = links.footerServices || [];
const infoLinks = links.footerInfo || [];
const legalLinks = links.footer || [];

const isCurrent = (routePath: string) => {
  const currentPath = router.currentRoute.value.path;
  if (routePath === '/') {
    return currentPath === '/';
  }
  return currentPath === routePath || currentPath.startsWith(`${routePath}/`);
};
</script>
