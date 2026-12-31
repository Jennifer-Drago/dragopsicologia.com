<template>
  <div>
    <section class="page-hero">
      <BrandMotifs variant="page" />
      <div class="container">
        <div class="page-hero-content">
          <h1 class="page-title">{{ contactContent?.title }}</h1>
          <p v-if="contactContent?.introText" class="page-lead">
            {{ contactContent.introText }}
          </p>
        </div>
      </div>
    </section>

    <AppBreadcrumbs
      :label="contactContent?.metaTitle || contactContent?.title || 'Contacto'"
    />

    <section class="section contact-section">
      <div class="container contact-grid">
        <ServicesTheForm
          :title="contactContent?.formTitle || 'Contáctame'"
          :reason-label="contactContent?.reasonLabel"
        />

        <div class="contact-info">
          <div class="contact-info-card">
            <span class="icon-badge" aria-hidden="true">
              <Icon name="andrsrxn:message-dots" />
            </span>
            <p>
              <strong>Whatsapp:</strong>
              <WhatsappNumberLink />
            </p>
          </div>

          <a
            class="contact-info-card contact-info-card--pink"
            :href="`mailto:${globalConfig.mail}`"
          >
            <span class="icon-badge icon-badge--pink" aria-hidden="true">
              <Icon name="andrsrxn:mail" />
            </span>
            <p>
              <strong>Email:</strong>
              <span>{{ globalConfig.mail }}</span>
            </p>
          </a>
        </div>
      </div>
    </section>

    <SectionsTextSection
      v-if="contactContent?.afterContact"
      v-bind="contactContent.afterContact"
      tone="cream"
    />
  </div>
</template>

<script setup lang="ts">
const { globalConfig } = useAppConfig();

const { data: contactContent } = await useAsyncData('contactPage', () =>
  queryCollection('content').path('/contacto').first()
);

usePageSeo(contactContent);
</script>
