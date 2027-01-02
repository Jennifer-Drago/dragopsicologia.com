<template>
  <header class="header-bar">
    <NuxtLink
      to="/"
      class="brand"
      aria-label="Drago Psicología — Inicio"
      @click="isOpen = false"
    >
      <img
        src="~/assets/img/62aa145b82827a6d64c6b7e6_marca_basica_horizontal.svg"
        width="264"
        height="91"
        alt=""
        class="brand-logo"
      >
    </NuxtLink>

    <nav class="site-nav" aria-label="Navegación principal">
      <NuxtLink
        v-for="page in desktopPages"
        :key="page.link"
        :to="page.link"
        class="nav-link"
        :class="{ 'is-active': isCurrent(page.link) }"
        :aria-current="isCurrent(page.link) ? 'page' : undefined"
      >
        {{ page.title }}
      </NuxtLink>
      <AppButton
        to="/contacto"
        variant="primary"
        size="sm"
        class="header-cta"
        :aria-current="isCurrent('/contacto') ? 'page' : undefined"
      >
        Contacta conmigo
      </AppButton>
    </nav>

    <button
      type="button"
      class="nav-toggle"
      :aria-expanded="isOpen"
      aria-controls="mobile-menu"
      :aria-label="isOpen ? 'Cerrar menú' : 'Abrir menú'"
      @click="isOpen = !isOpen"
    >
      <span class="nav-toggle__icon" aria-hidden="true">
        <span /><span /><span />
      </span>
    </button>

    <Transition name="mobile-menu">
      <div v-if="isOpen" id="mobile-menu" class="mobile-menu">
        <nav class="mobile-menu__nav" aria-label="Navegación móvil">
          <NuxtLink
            v-for="page in allPages"
            :key="page.link"
            :to="page.link"
            class="mobile-menu__link"
            :class="{ 'is-current': isCurrent(page.link) }"
            :aria-current="isCurrent(page.link) ? 'page' : undefined"
            @click="isOpen = false"
          >
            {{ page.title }}
          </NuxtLink>
        </nav>
        <div class="mobile-menu__contact">
          <ContactLinks vertical icons />
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const { links } = useAppConfig();
const allPages = links.header || [];
// Contacto is reached through the desktop CTA, so it is not repeated there.
const desktopPages = allPages.filter((page) => page.link !== '/contacto');

const router = useRouter();
const isOpen = ref(false);

const isCurrent = (routePath: string) => {
  const currentPath = router.currentRoute.value.path;
  if (routePath === '/') {
    return currentPath === '/';
  }
  return currentPath === routePath || currentPath.startsWith(`${routePath}/`);
};

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    isOpen.value = false;
  }
};

watch(isOpen, (open) => {
  if (import.meta.client) {
    document.body.classList.toggle('menu-open', open);
  }
});

watch(
  () => router.currentRoute.value.fullPath,
  () => {
    isOpen.value = false;
  }
);

let desktopQuery: MediaQueryList | null = null;

const onDesktopChange = (event: MediaQueryListEvent) => {
  if (event.matches) {
    isOpen.value = false;
  }
};

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  desktopQuery = window.matchMedia('(min-width: 1181px)');
  desktopQuery.addEventListener('change', onDesktopChange);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  desktopQuery?.removeEventListener('change', onDesktopChange);
  if (import.meta.client) {
    document.body.classList.remove('menu-open');
  }
});
</script>
