<template>
  <div>
    <HeroSection
      :title1="homeContent?.title1"
      :title2="homeContent?.title2"
      :cta="homeContent?.cta"
      cta-to="/contacto"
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
    <SectionsServices />
    <SectionsAppointment />
    <SectionsPricing />
    <SectionsCta />
  </div>
</template>

<script setup lang="ts">
const { seo } = useAppConfig();

definePageMeta({
  title: 'Home',
});

const { data: homeContent } = await useAsyncData('home', () =>
  queryCollection('content').path('/').first()
);

useHead({
  titleTemplate: seo.siteName,
});

useSeoMeta({
  description: homeContent.value?.description || '',
});
</script>
