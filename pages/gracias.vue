<template>
  <div v-if="content">
    <HeroSection
      :title1="content.hero?.title"
      :subtitle="content.hero?.subtitle"
      :cta="content.hero?.cta?.label"
      :cta-to="content.hero?.cta?.to || '/'"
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
        >
      </template>
    </HeroSection>
  </div>
</template>

<script setup lang="ts">
const { data: content } = await useAsyncData('gracias', () =>
  queryCollection('content').path('/gracias').first()
);

usePageSeo(content);

useHead({
  meta: [{ name: 'robots', content: 'noindex' }],
});
</script>
