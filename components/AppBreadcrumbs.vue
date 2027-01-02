<template>
  <nav
    v-if="crumbs.length > 1"
    class="app-breadcrumbs"
    aria-label="Migas de pan"
  >
    <ol class="breadcrumbs-list">
      <li v-for="(crumb, index) in crumbs" :key="crumb.to" class="breadcrumbs-item">
        <span v-if="index > 0" class="breadcrumbs-separator" aria-hidden="true">
          /
        </span>
        <span
          v-if="index === crumbs.length - 1"
          class="breadcrumbs-current"
          aria-current="page"
        >
          {{ crumb.label }}
        </span>
        <NuxtLink v-else :to="crumb.to" class="breadcrumbs-link">
          {{ crumb.label }}
        </NuxtLink>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
type Crumb = { label: string; to: string };

const props = defineProps<{ label?: string }>();

const route = useRoute();
const { globalConfig, links } = useAppConfig();

const routeLabels = new Map<string, string>();
for (const link of [
  ...(links.header ?? []),
  ...(links.footerServices ?? []),
  ...(links.footerInfo ?? []),
  ...(links.footer ?? []),
]) {
  routeLabels.set(link.link.replace(/\/+$/, '') || '/', link.title);
}

const humanize = (segment: string) => {
  const text = decodeURIComponent(segment).replace(/[-_]+/g, ' ').trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const crumbs = computed<Crumb[]>(() => {
  const path = route.path.replace(/\/+$/, '');
  if (!path) {
    return [];
  }

  const segments = path.split('/').filter(Boolean);
  return [
    { label: 'Inicio', to: '/' },
    ...segments.map((segment, index) => {
      const to = `/${segments.slice(0, index + 1).join('/')}`;
      const isLast = index === segments.length - 1;
      const label =
        (isLast ? props.label : undefined) ||
        routeLabels.get(to) ||
        humanize(segment);
      return { label, to };
    }),
  ];
});

const siteUrl = globalConfig.siteUrl.replace(/\/+$/, '');
const toAbsoluteUrl = (to: string) =>
  to === '/' ? `${siteUrl}/` : `${siteUrl}${to}`;

const breadcrumbJsonLd = computed(() =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.value.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: toAbsoluteUrl(crumb.to),
    })),
  }).replace(/</g, '\\u003c')
);

useHead(() => ({
  script:
    crumbs.value.length > 1
      ? [
          {
            key: 'breadcrumb-jsonld',
            type: 'application/ld+json',
            innerHTML: breadcrumbJsonLd.value,
          },
        ]
      : [],
}));
</script>
