<template>
  <div v-if="content">
    <HeroSection
      :title1="content.hero?.title"
      :title2="content.hero?.accent"
      :subtitle="content.hero?.subtitle"
      :cta="content.hero?.cta?.label"
      :cta-to="content.hero?.cta?.to || '/contacto'"
      show-contact
    >
      <template #photo>
        <img
          src="~/assets/img/62a998619e07d6680f80609a_profilePicture.jpg"
          srcset="
            ~/assets/img/62a998619e07d6680f80609a_profilePicture-p-500.jpeg   500w,
            ~/assets/img/62a998619e07d6680f80609a_profilePicture-p-800.jpeg   800w,
            ~/assets/img/62a998619e07d6680f80609a_profilePicture-p-1080.jpeg 1080w,
            ~/assets/img/62a998619e07d6680f80609a_profilePicture-p-1600.jpeg 1600w,
            ~/assets/img/62a998619e07d6680f80609a_profilePicture.jpg         4608w
          "
          sizes="(max-width: 900px) 88vw, 480px"
          width="4608"
          height="3456"
          alt="Jennifer Drago, psicóloga"
          fetchpriority="high"
        >
      </template>
    </HeroSection>

    <AppBreadcrumbs :label="content.title || 'Sobre mí'" />

    <section class="section about-section">
      <div class="container about-layout">
        <div class="about-heading">
          <AnchorTitle id="sobre-mi">{{ content.title }}</AnchorTitle>
        </div>
        <div class="prose about-bio">
          <ContentRenderer :value="content" />
        </div>
      </div>
    </section>

    <SectionsCta
      v-if="content.cta"
      :id="content.cta.id"
      :title="content.cta.title"
      :text="content.cta.text"
      :cta="content.cta.action.label"
      :to="content.cta.action.to"
      :links="content.cta.links"
    />
  </div>
</template>

<script setup lang="ts">
const { data: content } = await useAsyncData('sobremi', () =>
  queryCollection('content').path('/sobremi').first()
);

usePageSeo(content);
</script>
