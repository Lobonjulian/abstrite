export const helpCards = [
  {
    id: "branches",
    title: "Ramas",
    description:
      "Abstrite Ramas te permite gestionar, versionar y documentar tus diseños en un solo lugar.",
    icon: "assets/icons/branches.svg",
    content:
      "Las Ramas de Abstrite te permiten trabajar en diferentes versiones de un diseño sin afectar el proyecto principal. Puedes crear ramas para experimentar con nuevas ideas, desarrollar funcionalidades, revisar cambios o colaborar con otros miembros del equipo de manera segura. Cada rama conserva su propio historial y documentación, facilitando la comparación entre versiones, el seguimiento de cambios y la aprobación de mejoras antes de integrarlas al flujo principal de trabajo.",
  },
  {
    id: "account",
    title: "Gestiona tu cuenta",
    description:
      "Configura los ajustes de tu cuenta, como tu correo electrónico, detalles del perfil y contraseña.",
    icon: "assets/icons/account.svg",
    content:
      "Desde la configuración de tu cuenta puedes administrar toda tu información personal y de acceso. Esto incluye actualizar tu correo electrónico, cambiar tu contraseña, editar tu perfil, configurar preferencias de notificaciones y gestionar la seguridad de tu cuenta. También puedes revisar sesiones activas, habilitar autenticación en dos pasos y personalizar la experiencia de uso dentro de Abstrite para adaptarla a tus necesidades.",
  },
  {
    id: "organizations",
    title: "Gestiona organizaciones, equipos y proyectos",
    description:
      "Usa las organizaciones, equipos y proyectos de Abstrite para organizar a tu gente y tu trabajo.",
    icon: "assets/icons/organizations.svg",
    content:
      "Las organizaciones de Abstrite te ayudan a estructurar el trabajo de forma eficiente entre diferentes equipos y proyectos. Puedes crear espacios separados para departamentos, clientes o productos, asignar roles y permisos específicos, e invitar colaboradores fácilmente. Los equipos permiten centralizar recursos y responsabilidades, mientras que los proyectos facilitan el seguimiento de tareas, diseños y documentación relacionada en un entorno organizado y colaborativo.",
  },
  {
    id: "billing",
    title: "Gestiona facturación",
    description: "Cambia suscripciones y detalles de pago.",
    icon: "assets/icons/billing.svg",
    content:
      "La sección de facturación te permite administrar todos los aspectos relacionados con tu suscripción en Abstrite. Puedes actualizar métodos de pago, descargar facturas, revisar el historial de cobros y cambiar entre diferentes planes según las necesidades de tu equipo. Además, tendrás acceso a información detallada sobre renovaciones, límites de uso y costos asociados a funcionalidades adicionales o usuarios extra.",
  },
  {
    id: "authentication",
    title: "Autentícate en Abstrite",
    description: "Configura SSO, SCIM y aprovisionamiento Just-in-Time.",
    icon: "assets/icons/authentication.svg",
    content:
      "Abstrite ofrece herramientas avanzadas de autenticación y gestión de acceso para empresas y equipos. Puedes configurar inicio de sesión único (SSO) para simplificar el acceso de los usuarios, habilitar SCIM para automatizar el aprovisionamiento y desprovisionamiento de cuentas, y utilizar aprovisionamiento Just-in-Time para crear usuarios automáticamente al iniciar sesión. Estas opciones mejoran la seguridad, reducen tareas administrativas y facilitan el cumplimiento de políticas internas de acceso.",
  },
  {
    id: "support",
    title: "Soporte de Abstrite",
    description: "Ponte en contacto con una persona real.",
    icon: "assets/icons/support.svg",
    content:
      "El equipo de soporte de Abstrite está disponible para ayudarte con cualquier duda, problema técnico o consulta relacionada con la plataforma. Puedes contactar al soporte para recibir asistencia personalizada, reportar errores, resolver problemas de acceso o recibir orientación sobre mejores prácticas. También encontrarás recursos útiles como documentación, preguntas frecuentes y guías paso a paso para sacar el máximo provecho de todas las funcionalidades de Abstrite.",
  },
];

export const FOOTER_DATA = [
  {
    title: "Abstrite",
    links: [{ label: "Ramas", link: "help/branches" }],
  },
  {
    title: "Recursos",
    links: [
      { label: "Blog", link: "/blog" },
      { label: "Centro de Ayuda", link: "/" },
      { label: "Notas de Versión", link: "/changelog" },
      { label: "Estado", link: "/status" },
    ],
  },
  {
    title: "Comunidad",
    links: [
      { label: "Twitter", link: "https://twitter.com" },
      { label: "LinkedIn", link: "https://linkedin.com" },
      { label: "Facebook", link: "https://facebook.com" },
      { label: "Dribble", link: "https://dribbble.com" },
      { label: "Podcast", link: "/podcast" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Acerca de", link: "/about" },
      { label: "Carreras", link: "/careers" },
      { label: "Legal", link: "/legal" },
      { label: "Contacto", link: "/contact", email: "info@abstrite.com" },
    ],
  },
];
