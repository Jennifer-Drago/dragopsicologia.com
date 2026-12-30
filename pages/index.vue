<template>
  <div v-if="page">
    <HeroSection
      :title1="page.hero?.title"
      :title2="page.hero?.accent"
      :subtitle="page.hero?.subtitle"
      :cta="page.hero?.cta?.label"
      :cta-to="page.hero?.cta?.to"
      show-contact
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
    <SectionsTextSection
      v-if="page.specialization"
      v-bind="page.specialization"
      tone="paper"
    />
    <SectionsCardGrid
      v-if="page.situations"
      v-bind="page.situations"
      tone="cream"
    />
    <SectionsCardGrid v-if="page.process" v-bind="page.process" tone="paper" />
    <SectionsTextSection
      v-if="page.relationships"
      v-bind="page.relationships"
      tone="aqua"
    />
    <SectionsTextSection v-if="page.about" v-bind="page.about" tone="paper" />
    <SectionsTextSection
      v-if="page.therapy"
      v-bind="page.therapy"
      tone="cream"
    />
    <SectionsAppointment v-if="page.contact" v-bind="page.contact" />
  </div>
</template>

<script setup lang="ts">
const { data: page } = await useAsyncData('home', () =>
  queryCollection('content').path('/').first()
);

useHead({
  title: page.value?.metaTitle || page.value?.title,
});

useSeoMeta({
  description: page.value?.description || '',
});
</script>
