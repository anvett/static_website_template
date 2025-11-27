export const aboutSectionConfig = {
  /* ────────────────────────────────────────────────
     CONTENIDO
  ───────────────────────────────────────────────── */
  title: "Sobre nosotros",
  description: `
    CO Diagnostic forma parte de <span class='font-semibold text-primary'>Osteosermed</span>, empresa especializada en salud y seguridad ocupacional.
    <br/><br/>
    Brindamos servicios de diagnóstico clínico con altos estándares profesionales, apoyando a las empresas en el cumplimiento normativo y en la protección integral de sus trabajadores.
    <br/><br/>
    Contamos con equipos certificados, personal calificado y procesos optimizados para evaluaciones médicas eficientes, confiables y precisas.
  `,

  /* ────────────────────────────────────────────────
     LAYOUT
  ───────────────────────────────────────────────── */
  bgColor: "bg-gradient-co-8",
  textColor: "text-dark",
  paddingY: "py-spacing-5 md:py-spacing-9",
  paddingX: "px-spacing-2 sm:px-spacing-4 lg:px-spacing-6",
  containerMax: "max-w-4xl",
  align: "center",
  sectionClasses: "",

  /* ────────────────────────────────────────────────
     TÍTULO
  ───────────────────────────────────────────────── */
  titleColor: "text-dark",
  titleFont: "font-primary",
  titleSize: "text-size-6 md:text-size-8",
  titleWeight: "font-bold",
  titleMargin: "mb-6",

  /* ────────────────────────────────────────────────
     DESCRIPCIÓN
  ───────────────────────────────────────────────── */
  descriptionColor: "text-dark/80",
  descriptionFont: "font-secondary",
  descriptionSize: "text-size-1 md:text-size-3",
  descriptionLeading: "leading-relaxed",
  descriptionMargin: "mb-spacing-3",

  /* ────────────────────────────────────────────────
     BOTÓN
  ───────────────────────────────────────────────── */
  enableButton: true,
  buttonText: "Conoce más sobre nosotros",
  buttonLink: "/nosotros",
  buttonAriaLabel: "Ir a la página de nosotros",

  // ESTILO DEL BOTÓN
  buttonClasses: "btn-main",
  buttonBg: "bg-secondary",
  buttonTextColor: "text-light",
  buttonHoverBg: "hover:bg-primary",
  buttonRounded: "rounded-custom-20",
  buttonPx: "px-8",
  buttonPy: "py-3",
  buttonSize: "text-size-2",
  buttonShadow: "",

  /* ────────────────────────────────────────────────
     ANIMACIONES
  ───────────────────────────────────────────────── */
  motionTitle: {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 },
  },

  motionDesc: {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 1 },
  },

  motionButton: {
    initial: { opacity: 0, scale: 0.96 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true },
    transition: { duration: 0.9 },
  },
};



/* ────────────────────────────────────────────────
_________________________________________________
________________________________________________________________
  About Section Nosotros Config File
_________________________________________________
─────────────────────────────────────────────────*/

export const aboutSectionConfigNosotros = {
  /* ────────────────────────────────────────────────
     CONTENIDO
  ───────────────────────────────────────────────── */
  title: "Nuestra Historia",
  description: `
    <span class='font-semibold text-primary'>Osteosermed</span> es una empresa líder con 28 años de trayectoria dedicada a la salud, la seguridad ocupacional y la importación y exportación de equipos médicos.
    <br/><br/>
    Desde 1997 hemos trabajado seleccionando y distribuyendo tecnología médica de alta calidad, estableciendo alianzas estratégicas con proveedores internacionales y construyendo una red de distribución sólida en todo el país.
    <br/><br/>
    Como parte de nuestra evolución y compromiso con la innovación, nace <span class='font-semibold text-primary'>CO Diagnostic</span>, una marca especializada que fortalece nuestra oferta en servicios diagnósticos clínicos y evaluaciones de salud ocupacional.
    <br/><br/>
    Nuestro enfoque siempre ha sido la excelencia, la ética, la tecnología avanzada y la atención personalizada, consolidándonos como un referente en el sector salud.
  `,

  /* ────────────────────────────────────────────────
     LAYOUT
  ───────────────────────────────────────────────── */
  bgColor: "bg-gradient-co-8",
  textColor: "text-dark",
  paddingY: "py-spacing-5 md:py-spacing-9",
  paddingX: "px-spacing-2 sm:px-spacing-4 lg:px-spacing-6",
  containerMax: "max-w-4xl",
  align: "center",
  sectionClasses: "",

  /* ────────────────────────────────────────────────
     TÍTULO
  ───────────────────────────────────────────────── */
  titleColor: "text-dark",
  titleFont: "font-primary",
  titleSize: "text-size-6 md:text-size-8",
  titleWeight: "font-bold",
  titleMargin: "mb-6",

  /* ────────────────────────────────────────────────
     DESCRIPCIÓN
  ───────────────────────────────────────────────── */
  descriptionColor: "text-dark/80",
  descriptionFont: "font-secondary",
  descriptionSize: "text-size-1 md:text-size-3",
  descriptionLeading: "leading-relaxed",
  descriptionMargin: "mb-spacing-3",

  /* ────────────────────────────────────────────────
     BOTÓN
  ───────────────────────────────────────────────── */
  enableButton: false,
  buttonText: "",
  buttonLink: "",
  buttonAriaLabel: "",

  // ESTILO DEL BOTÓN
  buttonClasses: "btn-main",
  buttonBg: "bg-secondary",
  buttonTextColor: "text-light",
  buttonHoverBg: "hover:bg-primary",
  buttonRounded: "rounded-custom-20",
  buttonPx: "px-8",
  buttonPy: "py-3",
  buttonSize: "text-size-2",
  buttonShadow: "",

  /* ────────────────────────────────────────────────
     ANIMACIONES
  ───────────────────────────────────────────────── */
  motionTitle: {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 },
  },

  motionDesc: {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 1 },
  },

  motionButton: {
    initial: { opacity: 0, scale: 0.96 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true },
    transition: { duration: 0.9 },
  },
};
