export default defineAppConfig({
  seo: {
    siteName: 'Drago Psicología',
  },
  globalConfig: {
    tel: '634 58 67 24',
    mail: 'dragopsicologia@gmail.com',
    address: 'Calle Narcís Monturiol 25, Cubelles (Barcelona)',
    siteUrl: 'https://www.dragopsicologia.com/',
    cif: '46968604M',
    name: 'Jennifer Drago Gómez',
  },
  links: {
    header: [
      {
        link: '/',
        title: 'Inicio',
      },
      {
        link: '/mujeres-y-cambio-vital',
        title: 'Mujeres y cambio vital',
      },
      {
        link: '/terapia-online',
        title: 'Terapia online',
      },
      {
        link: '/relaciones-y-no-monogamias',
        title: 'Relaciones y no monogamias',
      },
      {
        link: '/sobremi',
        title: 'Sobre mí',
      },
      {
        link: '/contacto',
        title: 'Contacto y reserva',
      },
    ],
    footer: [
      { link: '/aviso-legal', title: 'Aviso legal' },
      { link: '/politica-de-cookies', title: 'Política de cookies' },
      { link: '/politica-de-privacidad', title: 'Política de privacidad' },
    ],
  },
  email: {
    sender: {
      email: 'contacto@dragopsicologia.com',
      name: '[Contacto Web] Dragopsicología.com',
    },
    subjectTemplate: `[Contacto Web] Nuevo mensaje de {{name}}`,
  },
});
