<template>
  <div class="contact-links" :class="{ 'contact-links--stack': vertical }">
    <WhatsappNumberLink class="contact-link" />
    <span v-if="!vertical" class="dot" aria-hidden="true">·</span>
    <a
      :href="`mailto:${globalConfig.mail}?subject=Mail%20de%20la%20web!`"
      class="contact-link"
    >
      {{ globalConfig.mail }}
    </a>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    vertical?: boolean;
  }>(),
  {
    vertical: false,
  }
);

const { globalConfig } = useAppConfig();
</script>
