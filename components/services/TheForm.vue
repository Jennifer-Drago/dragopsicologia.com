<template>
  <div class="contact-card">
    <div class="form-head">
      <span class="icon-badge icon-badge--aqua" aria-hidden="true">
        <Icon name="andrsrxn:mail-heart" />
      </span>
      <h2 class="form-title" :class="{ 'form-title--center': centredTitle }">
        {{ title }}
      </h2>
    </div>

    <form class="contact-form" @submit.prevent="submitForm">
      <div class="field">
        <label :for="`${uid}-name`">Nombre</label>
        <input
          :id="`${uid}-name`"
          name="name"
          type="text"
          autocomplete="name"
          placeholder="Nombre"
          maxlength="256"
          required
        >
      </div>

      <div class="field">
        <label :for="`${uid}-email`">Email</label>
        <input
          :id="`${uid}-email`"
          name="email"
          type="email"
          autocomplete="email"
          autocapitalize="none"
          autocorrect="off"
          spellcheck="false"
          placeholder="Email"
          maxlength="256"
          required
        >
      </div>

      <div class="field">
        <label :for="`${uid}-reason`">{{ reasonLabel }} (opcional)</label>
        <select :id="`${uid}-reason`" name="reason">
          <option value="">Prefiero no indicarlo</option>
          <option value="Mujeres y cambio vital">Mujeres y cambio vital</option>
          <option value="Terapia online">Terapia online</option>
          <option value="Relaciones y no monogamias">
            Relaciones y no monogamias
          </option>
          <option value="No lo sé todavía">No lo sé todavía</option>
        </select>
      </div>

      <div class="field">
        <label :for="`${uid}-message`">Tu mensaje (opcional)</label>
        <textarea
          :id="`${uid}-message`"
          name="message"
          maxlength="5000"
          placeholder="Cuéntame brevemente tu situación (opcional)"
        />
      </div>

      <label class="checkbox-field" :for="`${uid}-privacy`">
        <input
          :id="`${uid}-privacy`"
          type="checkbox"
          name="checkbox"
          required
        >
        <span>
          He leído y acepto la
          <NuxtLink to="/politica-de-privacidad" @click.stop>política de privacidad</NuxtLink>
        </span>
      </label>

      <div :key="captchaId" class="cf-turnstile" :data-sitekey="siteKey" />

      <button
        type="submit"
        class="btn btn--primary form-submit"
        :disabled="isSubmitting"
        :aria-busy="isSubmitting"
      >
        Enviar
      </button>
    </form>

    <p v-if="errorsInForm" class="form-error" role="alert">
      Uups! Algo ha fallado enviando el formulario, por favor vuelve a
      rellenarlo
    </p>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    reasonLabel?: string;
    centredTitle?: boolean;
    buttonVariant?: 'yellow' | 'green';
  }>(),
  {
    title: '¡Contacta conmigo!',
    reasonLabel: 'Servicio de interés',
    centredTitle: true,
    buttonVariant: 'yellow',
  }
);

const uid = useId();
const errorsInForm = ref(false);
const isSubmitting = ref(false);
const token = ref('');

const siteKey = useRuntimeConfig().public.turnstileSiteKey;
const captchaId = useId();

const resetForm = (form: HTMLFormElement) => {
  form.reset();
  errorsInForm.value = false;
};

const submitForm = async (event: SubmitEvent) => {
  if (isSubmitting.value) {
    return;
  }

  errorsInForm.value = false;
  isSubmitting.value = true;
  const form = event.target as HTMLFormElement;
  const formData = new FormData(form);
  formData.append('token', token.value);

  try {
    const response = await $fetch('/api/submit', {
      method: 'POST',
      body: formData,
    });

    resetForm(form);

    if (response.ok || (response as unknown as string) === 'Email sent') {
      await navigateTo('/gracias');
    } else {
      console.error('Error sending form:', response.statusText);
      errorsInForm.value = true;
    }
  } catch (error) {
    console.error('HTTP Error', error);
    errorsInForm.value = true;
  } finally {
    isSubmitting.value = false;
  }
};
</script>
