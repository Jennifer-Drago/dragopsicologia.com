<template>
  <section class="section services">
    <div class="container">
      <div v-if="!hideHeading" class="section-heading">
        <h2 class="section-title">{{ content?.title }}</h2>
      </div>

      <ul class="services-grid">
        <SectionsServicesItem
          v-for="service in services"
          :key="service.link"
          :content="service.content"
          :link="service.link"
          :icon="service.icon"
          :title="service.title"
          :tone="service.tone"
          :wide="service.wide"
          :blend="service.blend"
        >
          <template #media>
            <img
              :src="service.image.src"
              :srcset="service.image.srcset"
              :sizes="service.sizes"
              :alt="service.alt"
              width="800"
              height="800"
              loading="lazy"
            >
          </template>
        </SectionsServicesItem>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { PageCollectionItemBase } from '@nuxt/content';

import imgDepresion from '~/assets/img/635105df57330c6d74f7582a_Instagram_post_-_3_(1)-p-800.png';
import imgDepresion500 from '~/assets/img/635105df57330c6d74f7582a_Instagram_post_-_3_(1)-p-500.png';
import imgPsiconutricion from '~/assets/img/635114b44d64e6ea1f689f80_Psiconutrición-p-800.png';
import imgPsiconutricion500 from '~/assets/img/635114b44d64e6ea1f689f80_Psiconutrición-p-500.png';
import imgDependencia from '~/assets/img/63512398b6cfd14f9ff3600b_Dependencia_emocional_(1)-p-800.png';
import imgDependencia500 from '~/assets/img/63512398b6cfd14f9ff3600b_Dependencia_emocional_(1)-p-500.png';
import imgSexologia from '~/assets/img/63512e6b9beccee8e2717fd6_Sexología-p-800.png';
import imgSexologia500 from '~/assets/img/63512e6b9beccee8e2717fd6_Sexología-p-500.png';
import imgFeminista from '~/assets/img/635137ac13c869a8126ce801_Instagram_post_-_3_(2)-p-800.png';
import imgFeminista500 from '~/assets/img/635137ac13c869a8126ce801_Instagram_post_-_3_(2)-p-500.png';
import imgPoliamor from '~/assets/img/63513bacaba700a82a19d823_Poliamor-p-800.png';
import imgPoliamor500 from '~/assets/img/63513bacaba700a82a19d823_Poliamor-p-500.png';
import imgOtros from '~/assets/img/6351469daba70048331a7e46_Otros-p-800.png';
import imgOtros500 from '~/assets/img/6351469daba70048331a7e46_Otros-p-500.png';

withDefaults(defineProps<{ hideHeading?: boolean }>(), {
  hideHeading: false,
});

const { data: content } = await useAsyncData('servicesSectionPage', () =>
  queryCollection('content').path('/servicios').first()
);

const { data: servicesPartials } = await useAsyncData('servicesPartials', () =>
  queryCollection('serviciosExcerpts').all()
);

// Keyed by slug (filename), e.g. "servicios/excerpts/estres-y-ansiedad"
// -> "estres-y-ansiedad".
const excerpts = (servicesPartials.value || []).reduce(
  (acc, curr) => ({
    ...acc,
    [curr.stem.split('/').pop()!]: curr,
  }),
  {} as { [k: string]: PageCollectionItemBase }
);

const cardSizes =
  '(max-width: 680px) 88vw, (max-width: 1020px) 42vw, (max-width: 1440px) 30vw, 360px';
const wideSizes =
  '(max-width: 680px) 88vw, (max-width: 1020px) 88vw, 44vw';

type ServiceConfig = {
  slug: string;
  title: string;
  link: string;
  icon: string;
  alt: string;
  tone: 'default' | 'pink' | 'aqua';
  wide: boolean;
  blend?: boolean;
  sizes: string;
  image: { src: string; srcset: string };
};

const rawServices: ServiceConfig[] = [
  {
    slug: 'estres-y-ansiedad',
    title: 'Ansiedad y estrés',
    link: '/servicios/estres-y-ansiedad',
    icon: 'andrsrxn:waves',
    alt: 'Mujer tapándose los oídos con expresión de estrés',
    tone: 'default' as const,
    wide: false,
    sizes: cardSizes,
    image: {
      src: '/img/635107093188a332f9a356f9_Ansiedad-p-800.png',
      srcset:
        '/img/635107093188a332f9a356f9_Ansiedad-p-500.png 500w, /img/635107093188a332f9a356f9_Ansiedad-p-800.png 800w, /img/635107093188a332f9a356f9_Ansiedad-p-1080.png 1080w',
    },
  },
  {
    slug: 'depresion',
    title: 'Depresión',
    link: '/servicios/depresion',
    icon: 'andrsrxn:cloud-rain',
    alt: 'Persona con un cartón triste cubriéndole el rostro',
    tone: 'pink' as const,
    wide: false,
    sizes: cardSizes,
    image: {
      src: imgDepresion,
      srcset: `${imgDepresion500} 500w, ${imgDepresion} 800w`,
    },
  },
  {
    slug: 'psiconutricion',
    title: 'Psiconutrición',
    link: '/servicios/psiconutricion',
    icon: 'andrsrxn:apple',
    alt: 'Persona sosteniendo una rodaja de sandía frente a su cara',
    tone: 'default' as const,
    wide: false,
    sizes: cardSizes,
    image: {
      src: imgPsiconutricion,
      srcset: `${imgPsiconutricion500} 500w, ${imgPsiconutricion} 800w`,
    },
  },
  {
    slug: 'dependencia-emocional',
    title: 'Apegos y dependencia emocional',
    link: '/servicios/dependencia-emocional',
    icon: 'andrsrxn:heart-handshake',
    alt: 'Dos manos entrelazadas sobre un fondo turquesa',
    tone: 'default' as const,
    wide: false,
    sizes: cardSizes,
    image: {
      src: imgDependencia,
      srcset: `${imgDependencia500} 500w, ${imgDependencia} 800w`,
    },
  },
  {
    slug: 'sexologia-problemas-sexuales',
    title: 'Sexología',
    link: '/servicios/sexologia-problemas-sexuales',
    icon: 'andrsrxn:butterfly',
    alt: 'Manos sosteniendo un melocotón sobre un fondo lila',
    tone: 'default' as const,
    wide: false,
    sizes: cardSizes,
    image: {
      src: imgSexologia,
      srcset: `${imgSexologia500} 500w, ${imgSexologia} 800w`,
    },
  },
  {
    slug: 'psicologa-feminista',
    title: 'Psicología feminista',
    link: '/servicios/psicologa-feminista',
    icon: 'andrsrxn:balance',
    alt: 'Persona de espaldas con una camiseta reivindicativa',
    tone: 'default' as const,
    wide: false,
    blend: true,
    sizes: cardSizes,
    image: {
      src: imgFeminista,
      srcset: `${imgFeminista500} 500w, ${imgFeminista} 800w`,
    },
  },
  {
    slug: 'poliamor-y-no-monogamia',
    title: 'Poliamor y no monogamias',
    link: '/servicios/poliamor-y-no-monogamia',
    icon: 'andrsrxn:heart-plus',
    alt: 'Piruletas con forma de corazón sobre un fondo turquesa',
    tone: 'default' as const,
    wide: true,
    sizes: wideSizes,
    image: {
      src: imgPoliamor,
      srcset: `${imgPoliamor500} 500w, ${imgPoliamor} 800w`,
    },
  },
  {
    slug: 'otros',
    title: 'Otros',
    link: '/servicios/otros',
    icon: 'andrsrxn:sparkles',
    alt: 'Sofá verde sobre una forma lila',
    tone: 'aqua' as const,
    wide: true,
    sizes: wideSizes,
    image: {
      src: imgOtros,
      srcset: `${imgOtros500} 500w, ${imgOtros} 800w`,
    },
  },
];

const services = computed(() =>
  rawServices.map((service) => ({
    ...service,
    content: excerpts[service.slug],
  }))
);
</script>
