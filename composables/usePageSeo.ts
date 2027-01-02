type FaqItem = { question: string; answer: string };

type PageSeo = {
  metaTitle?: string | null;
  title?: string | null;
  description?: string | null;
  faq?: { items?: FaqItem[] | null } | null;
};

type OfferSchema = {
  name: string;
  price: string;
  description?: string;
};

type ServiceSchema = {
  serviceType: string;
  audience: string;
  offers?: OfferSchema[];
};

const SERVICES: Record<string, ServiceSchema> = {
  '/mujeres-y-cambio-vital': {
    serviceType:
      'Terapia psicológica online para mujeres en etapas de cambio vital',
    audience: 'Mujeres en etapas de cambio vital',
    offers: [
      {
        name: 'Sesión individual online',
        price: '60',
        description: '50 minutos · Online',
      },
    ],
  },
  '/terapia-online': {
    serviceType: 'Terapia psicológica individual online',
    audience: 'Personas adultas',
    offers: [
      {
        name: 'Terapia individual online',
        price: '60',
        description: '50 minutos',
      },
      {
        name: 'Sesiones conjuntas en no monogamias',
        price: '80',
        description: '60 minutos',
      },
    ],
  },
  '/relaciones-y-no-monogamias': {
    serviceType:
      'Terapia psicológica online para poliamor, relaciones abiertas y otras no monogamias',
    audience: 'Personas adultas',
    offers: [
      {
        name: 'Terapia individual',
        price: '60',
        description: '50 minutos · Online',
      },
      {
        name: 'Sesiones conjuntas',
        price: '80',
        description: '60 minutos · Online',
      },
    ],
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
  const personId = `${siteUrl}/#jennifer-drago`;

  const schemaGraph = computed<Record<string, unknown>[]>(() => {
    const url = canonical.value;
    const path = pagePath.value;
    const siteGraph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: seo.siteName,
        url: `${siteUrl}/`,
        description:
          'Consulta de psicología online para personas adultas, con especial atención a mujeres en procesos de cambio vital.',
        logo: `${siteUrl}/img/favicon/android-chrome-512x512.png`,
        image: `${siteUrl}/img/og/home.png`,
        telephone,
        email: globalConfig.mail,
        founder: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Jennifer Drago',
        alternateName: globalConfig.name,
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
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${siteUrl}/`,
        name: seo.siteName,
        inLanguage: 'es-ES',
        publisher: { '@id': organizationId },
      },
    ];

    if (!title.value) {
      return siteGraph;
    }

    const isProfile = path === '/sobremi';
    const isContact = path === '/contacto';
    const service = SERVICES[path];
    const pageNode: Record<string, unknown> = {
      '@type': isProfile ? 'ProfilePage' : isContact ? 'ContactPage' : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title.value,
      ...(description.value ? { description: description.value } : {}),
      inLanguage: 'es-ES',
      isPartOf: { '@id': websiteId },
      about: { '@id': isProfile ? personId : organizationId },
      publisher: { '@id': organizationId },
      mainEntity: { '@id': isProfile ? personId : organizationId },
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
        ...(service.offers?.length
          ? {
              offers: service.offers.map((offer) => ({
                '@type': 'Offer',
                name: offer.name,
                price: offer.price,
                priceCurrency: 'EUR',
                availability: 'https://schema.org/InStock',
                url,
                ...(offer.description
                  ? { description: offer.description }
                  : {}),
              })),
            }
          : {}),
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
        inLanguage: 'es-ES',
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
