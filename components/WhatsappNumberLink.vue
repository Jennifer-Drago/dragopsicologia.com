<template>
  <a :href="`https://wa.me/${formattedPhoneNumber}`">{{ globalConfig.tel }}</a>
</template>

<script setup lang="ts">
const { globalConfig } = useAppConfig();

const digits = globalConfig.tel?.replace(/\D/g, '') ?? '';
// wa.me requires the country code; local Spanish numbers are stored as 9 digits.
const formattedPhoneNumber = digits.length === 9 ? `34${digits}` : digits;
</script>
