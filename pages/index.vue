<template>
  <div v-if="page">
    <HeroSection
      :title1="page.hero?.title"
      :title2="page.hero?.accent"
      :subtitle="page.hero?.subtitle"
      :byline="page.hero?.byline"
      :cta="page.hero?.cta?.label"
      :cta-to="page.hero?.cta?.to"
    >
      <template #photo>
        <img
          src="~/assets/img/62ed56cc3da29eeedcfded2a_profilePicture.jpg"
          srcset="
            ~/assets/img/62ed56cc3da29eeedcfded2a_profilePicture-p-500.jpg   500w,
            ~/assets/img/62ed56cc3da29eeedcfded2a_profilePicture-p-800.jpg   800w,
            ~/assets/img/62ed56cc3da29eeedcfded2a_profilePicture-p-1080.jpg 1080w,
            ~/assets/img/62ed56cc3da29eeedcfded2a_profilePicture.jpg        1515w
          "
          sizes="(max-width: 900px) 88vw, 480px"
          width="1515"
          height="1136"
          alt="Jennifer Drago, psicóloga"
          fetchpriority="high"
        >
      </template>
    </HeroSection>
    <SectionsCardGrid
      v-if="page.situations"
      v-bind="page.situations"
      tone="paper"
    />
    <SectionsTextSection
      v-if="page.specialization"
      v-bind="page.specialization"
      tone="cream"
    />
    <SectionsTextSection
      v-if="page.therapy"
      v-bind="page.therapy"
      tone="paper"
    />
    <SectionsTextSection
      v-if="page.relationships"
      v-bind="page.relationships"
      tone="aqua"
    />
    <SectionsAboutTeaser v-if="page.about" v-bind="page.about" tone="cream" />
    <SectionsCta
      v-if="page.cta"
      :title="page.cta.title"
      :text="page.cta.text"
      :cta="page.cta.action.label"
      :to="page.cta.action.to"
    />
  </div>
</template>

<script setup lang="ts">
const { data: page } = await useAsyncData('home', () =>
  queryCollection('content').path('/').first()
);

usePageSeo(page);
</script>
