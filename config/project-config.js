// project-config.js
// Configuración base para generar estructura de cualquier proyecto
// usando setup-structure.js

export const projectStructure = {
  // ==========================================
  // 📁 Carpetas a generar dentro de /public/assets
  // ==========================================
  folders: [
    "public/assets/icons",

    "public/assets/images/backgrounds",
    "public/assets/images/cta",
    "public/assets/images/hero",
    "public/assets/images/logos",
    "public/assets/images/productos",
    "public/assets/images/sections",
    "public/assets/images/servicios",
    "public/assets/images/testimonials",
  ],

  // ==========================================
  // 📄 Páginas internas base del template
  // (page.jsx del root NO se genera porque ya existe)
  // ==========================================
  pages: [
    {
      path: "src/app/nosotros/page.jsx",
      title: "Nosotros",
      description:
        "Información general sobre la empresa. Reemplaza este texto en tu proyecto.",
      overwrite: true,
    },
    {
      path: "src/app/servicios/page.jsx",
      title: "Servicios",
      description:
        "Lista general de servicios ofrecidos. Ajusta este contenido según el proyecto.",
      overwrite: true,
    },
    {
      path: "src/app/productos/page.jsx",
      title: "Productos",
      description:
        "Sección para mostrar productos o ítems destacables del proyecto.",
      overwrite: true,
    },
    {
      path: "src/app/contacto/page.jsx",
      title: "Contacto",
      description:
        "Formulario y datos de contacto del proyecto. Personaliza esta sección según la empresa.",
      overwrite: true,
    },
    {
      path: "src/app/faqs/page.jsx",
      title: "Preguntas frecuentes",
      description:
        "Respuestas a dudas comunes. Reemplaza este contenido por las preguntas reales del cliente.",
      overwrite: true,
    },

    // ==========================================
    // 📘 Sección legal
    // ==========================================
    {
      path: "src/app/legal/cookies/page.jsx",
      title: "Política de Cookies",
      description: "",
      overwrite: true,
    },
    {
      path: "src/app/legal/politica-de-privacidad/page.jsx",
      title: "Política de Privacidad",
      description: "",
      overwrite: true,
    },
    {
      path: "src/app/legal/terminos-de-uso/page.jsx",
      title: "Términos de Uso",
      description: "",
      overwrite: true,
    },
  ],
};
