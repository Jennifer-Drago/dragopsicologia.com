type FaqItem = { question: string; answer: string };

type PageSeo = {
  metaTitle?: string | null;
  title?: string | null;
  description?: string | null;
  faq?: { items?: FaqItem[] | null } | null;
};

type ServiceSchema = {
  serviceType: string;
  audience: string;
};

const SERVICES: Record<string, ServiceSchema> = {
  '/mujeres-y-cambio-vital': {
    serviceType:
      'Acompañamiento psicológico para mujeres en procesos de cambio vital',
    audience: 'Mujeres en procesos de cambio vital',
  },
  '/terapia-online': {
    serviceType: 'Terapia psicológica individual online',
    audience: 'Personas adultas',
  },
  '/relaciones-y-no-monogamias': {
    serviceType: 'Acompañamiento psicológico en relaciones y no monogamias',
    audience: 'Personas adultas',
  },
};

export function usePageSeo(
  page: Ref<PageSeo | null | undefined>,
  options: { noindex?: boolean } = {}
) {
  const route = useRoute();
  const { seo, globalConfig } = useAppConfig();
  const siteUrl = globalConfig.siteUrl.replace(/\/+$/, '');
  const pagePath = computed(() => route.path.replace(/\/+$/, '') || '/');

  const title = computed(() => {
    const value = page.value;
    return value?.metaTitle || value?.title || '';
  });
  const description = computed(() => page.value?.description || '');
  const canonical = computed(() => `${siteUrl}${pagePath.value}`);

  const phoneDigits = globalConfig.tel.replace(/\D/g, '');
  const telephone =
    phoneDigits.length === 9 ? `+34${phoneDigits}` : `+${phoneDigits}`;

  const organizationId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const personId = `${siteUrl}/#person`;

  const schemaGraph = computed<Record<string, unknown>[]>(() => {
    const url = canonical.value;
    const path = pagePath.value;
    const siteGraph: Record<string, unknown>[] = [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${siteUrl}/`,
        name: seo.siteName,
        inLanguage: 'es',
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'ProfessionalService',
        '@id': organizationId,
        name: seo.siteName,
        url: `${siteUrl}/`,
        image: `${siteUrl}/img/og/home.png`,
        logo: `${siteUrl}/img/favicon/android-chrome-512x512.png`,
        telephone,
        email: globalConfig.mail,
        address: {
          '@type': 'PostalAddress',
          addressLocality: globalConfig.addressLocality,
          addressRegion: globalConfig.addressRegion,
          postalCode: globalConfig.postalCode,
          addressCountry: globalConfig.addressCountry,
        },
        founder: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: globalConfig.name,
        alternateName: 'Jennifer Drago',
        jobTitle: 'Psicóloga sanitaria',
        url: `${siteUrl}/sobremi`,
        worksFor: { '@id': organizationId },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Universidad de Barcelona',
        },
        knowsAbout: [
          'Psicología online para mujeres en procesos de cambio vital',
          'Terapia psicológica individual online',
          'Relaciones y no monogamias',
          'Perspectiva de género',
        ],
      },
    ];

    if (!title.value) {
      return siteGraph;
    }

    const service = SERVICES[path];
    const pageNode: Record<string, unknown> = {
      '@type':
        path === '/sobremi'
          ? 'AboutPage'
          : path === '/contacto'
            ? 'ContactPage'
            : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title.value,
      ...(description.value ? { description: description.value } : {}),
      inLanguage: 'es',
      isPartOf: { '@id': websiteId },
      about: { '@id': organizationId },
      publisher: { '@id': organizationId },
      mainEntity: { '@id': path === '/sobremi' ? personId : organizationId },
    };
    const graph = [...siteGraph, pageNode];

    if (service) {
      const serviceId = `${url}#service`;
      pageNode.mainEntity = { '@id': serviceId };
      graph.push({
        '@type': 'Service',
        '@id': serviceId,
        name: title.value,
        serviceType: service.serviceType,
        ...(description.value ? { description: description.value } : {}),
        url,
        provider: { '@id': organizationId },
        audience: {
          '@type': 'PeopleAudience',
          audienceType: service.audience,
        },
      });
    }

    const faqItems = page.value?.faq?.items ?? [];
    if (faqItems.length) {
      const faqId = `${url}#faq`;
      pageNode.hasPart = { '@id': faqId };
      graph.push({
        '@type': 'FAQPage',
        '@id': faqId,
        url,
        name: title.value,
        inLanguage: 'es',
        isPartOf: { '@id': websiteId },
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      });
    }

    return graph;
  });

  const robots = computed(() =>
    options.noindex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large'
  );

  useHead(() => ({
    title: title.value || undefined,
    link: [{ rel: 'canonical', href: canonical.value }],
    meta: [{ name: 'robots', content: robots.value }],
    script: [
      {
        key: 'page-jsonld',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': schemaGraph.value,
        }).replace(/</g, '\\u003c'),
      },
    ],
  }));

  useSeoMeta({
    description,
    ogTitle: title,
    ogDescription: description,
    ogImageAlt: title,
    ogUrl: canonical,
    ogType: 'website',
    ogLocale: 'es_ES',
    twitterTitle: title,
    twitterDescription: description,
    twitterImageAlt: title,
  });
}
