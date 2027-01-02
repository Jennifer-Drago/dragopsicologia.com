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
        <label :for="`${uid}-email`">Correo electrónico</label>
        <input
          :id="`${uid}-email`"
          name="email"
          type="email"
          autocomplete="email"
          autocapitalize="none"
          autocorrect="off"
          spellcheck="false"
          placeholder="Correo electrónico"
          maxlength="256"
          required
        >
      </div>

      <AppSelect
        :id="`${uid}-reason`"
        :label="`${reasonLabel} (opcional)`"
        name="reason"
      >
        <option value="">Selecciona una opción</option>
        <option value="Mujeres y cambio vital">Mujeres y cambio vital</option>
        <option value="Terapia online">Terapia online</option>
        <option value="Relaciones y no monogamias">
          Relaciones y no monogamias
        </option>
        <option value="No lo sé todavía">No lo sé todavía</option>
      </AppSelect>

      <div class="field">
        <label :for="`${uid}-message`">Mensaje</label>
        <textarea
          :id="`${uid}-message`"
          required
          name="message"
          maxlength="5000"
          placeholder="Déjame tu mensaje"
        />
      </div>

      <AppCheckbox :id="`${uid}-privacy`" name="privacy" required>
        He leído la
        <NuxtLink to="/politica-de-privacidad" @click.stop>
          información sobre protección de datos
        </NuxtLink>.
      </AppCheckbox>
      <p class="privacy-hint">
        Por tu privacidad, evita incluir diagnósticos, antecedentes sanitarios u
        otra información sensible en este formulario.
      </p>
      <p class="privacy-hint">
        Responsable: Jennifer Drago. Finalidad: gestionar tu consulta. Puedes
        consultar la información sobre el tratamiento de tus datos y el
        ejercicio de tus derechos en la
        <NuxtLink to="/politica-de-privacidad">
          Política de privacidad
        </NuxtLink>.
      </p>
      <p class="privacy-hint">
        Base jurídica: tu consentimiento y, en su caso, medidas precontractuales.
        Puedes ejercer tus derechos de acceso, rectificación, supresión,
        oposición, limitación y portabilidad escribiendo a
        {{ globalConfig.mail }}.
      </p>
      <div :key="captchaId" class="cf-turnstile" :data-sitekey="siteKey" />

      <AppButton
        type="submit"
        variant="primary"
        class="form-submit"
        :disabled="isSubmitting"
        :aria-busy="isSubmitting"
      >
        Enviar consulta
      </AppButton>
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

const { globalConfig } = useAppConfig();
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

<style scoped>
.privacy-hint {
  color: var(--ink-soft);
  font-size: 0.82rem;
  line-height: 1.5;
}
</style>
