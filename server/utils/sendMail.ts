import type { H3Event, EventHandlerRequest } from 'h3';

type MailInfoFromForm = {
  name: string;
  email: string;
  reason?: string;
  message: string;
};

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const sendMail = async ({
  mail,
  event,
}: {
  mail: MailInfoFromForm;
  event: H3Event<EventHandlerRequest>;
}) => {
  const { email: configEmail, globalConfig } = useAppConfig();
  const runtimeConfig = useRuntimeConfig(event);

  // https://resend.com/docs/api-reference/emails/send-email
  return $fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${runtimeConfig.resend.apiKey}` },
    body: {
      from: `${configEmail.sender.name} <${configEmail.sender.email}>`,
      to: [globalConfig.mail],
      reply_to: mail.email,
      subject: configEmail.subjectTemplate.replace('{{name}}', mail.name),
      html: `
        <p>Nombre: ${escapeHtml(mail.name)}</p>
        <p>Email: ${escapeHtml(mail.email)}</p>
        ${mail.reason ? `<p>Servicio de interés: ${escapeHtml(mail.reason)}</p>` : ''}
        <p>Mensaje: ${escapeHtml(mail.message)}</p>
      `,
    },
  });
};
