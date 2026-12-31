<template>
  <div class="contact-links" :class="{ 'contact-links--stack': vertical }">
    <span class="contact-item">
      <Icon
        v-if="icons"
        name="andrsrxn:message-dots"
        class="contact-icon"
        aria-hidden="true"
      />
      <WhatsappNumberLink class="contact-link" />
    </span>
    <span v-if="!vertical" class="dot" aria-hidden="true">·</span>
    <span class="contact-item">
      <Icon
        v-if="icons"
        name="andrsrxn:mail"
        class="contact-icon"
        aria-hidden="true"
      />
      <a
        :href="`mailto:${globalConfig.mail}?subject=Mail%20de%20la%20web!`"
        class="contact-link"
      >
        {{ globalConfig.mail }}
      </a>
    </span>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    vertical?: boolean;
    icons?: boolean;
  }>(),
  {
    vertical: false,
    icons: false,
  }
);

const { globalConfig } = useAppConfig();
</script>
