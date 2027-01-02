<template>
  <div>
    <section class="page-hero">
      <BrandMotifs variant="page" />
      <div class="container">
        <div class="page-hero-content">
          <h1 class="page-title">{{ contactContent?.title }}</h1>
          <CopyText
            v-if="contactContent?.introText"
            :text="contactContent.introText"
            class="page-lead"
          />
        </div>
      </div>
    </section>

    <AppBreadcrumbs label="Contacto y reserva" />

    <section class="section contact-section">
      <div class="container contact-grid">
        <ServicesTheForm
          :title="contactContent?.formTitle || 'Escríbeme'"
          :reason-label="contactContent?.reasonLabel || '¿En qué puedo ayudarte?'"
        />

        <div v-if="contactContent?.channels" class="contact-info">
          <h2 class="contact-info__title">
            {{ contactContent.channels.title }}
          </h2>

          <div class="contact-info-card">
            <span class="icon-badge" aria-hidden="true">
              <Icon name="andrsrxn:message-dots" />
            </span>
            <div class="contact-info-card__body">
              <p class="contact-info-card__label">
                <strong>{{ contactContent.channels.whatsapp.title }}</strong>
              </p>
              <p>{{ contactContent.channels.whatsapp.text }}</p>
              <p><WhatsappNumberLink /></p>
            </div>
          </div>

          <a
            class="contact-info-card contact-info-card--pink"
            :href="`mailto:${globalConfig.mail}`"
          >
            <span class="icon-badge icon-badge--pink" aria-hidden="true">
              <Icon name="andrsrxn:mail" />
            </span>
            <div class="contact-info-card__body">
              <p class="contact-info-card__label">
                <strong>{{ contactContent.channels.email.title }}</strong>
              </p>
              <p>{{ contactContent.channels.email.text }}</p>
              <p><span>{{ globalConfig.mail }}</span></p>
            </div>
          </a>

          <p class="contact-info__note">
            {{ contactContent.channels.note }}
          </p>

          <div
            v-if="contactContent.emergencyNotice"
            class="contact-info-card contact-info-card--alert contact-info__emergency"
          >
            <span class="icon-badge icon-badge--alert" aria-hidden="true">
              <Icon name="andrsrxn:warning-circle" />
            </span>
            <div class="contact-info-card__body">
              <p class="contact-info-card__label">
                <strong>Aviso de urgencias</strong>
              </p>
              <p>{{ contactContent.emergencyNotice }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <SectionsCardGrid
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
