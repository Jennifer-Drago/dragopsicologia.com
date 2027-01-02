export default defineAppConfig({
  seo: {
    siteName: 'Drago Psicología',
  },
  globalConfig: {
    tel: '634 58 67 24',
    mail: 'contacto@dragopsicologia.com',
    address: 'La Puebla de Castro, Huesca',
    addressLocality: 'La Puebla de Castro',
    addressRegion: 'Huesca',
    postalCode: '22435',
    addressCountry: 'ES',
    siteUrl: 'https://dragopsicologia.com/',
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
    footerServices: [
      { link: '/mujeres-y-cambio-vital', title: 'Mujeres y cambio vital' },
      { link: '/terapia-online', title: 'Terapia online' },
      { link: '/relaciones-y-no-monogamias', title: 'Relaciones y no monogamias' },
    ],
    footerInfo: [
      { link: '/sobremi', title: 'Sobre mí' },
      { link: '/servicios/psicologa-feminista', title: 'Perspectiva de género' },
      { link: '/contacto', title: 'Contacto' },
    ],
    footer: [
      { link: '/aviso-legal', title: 'Aviso legal' },
      { link: '/politica-de-privacidad', title: 'Política de privacidad' },
      { link: '/politica-de-cookies', title: 'Política de cookies' },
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
