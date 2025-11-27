// /src/data/menuConfig.js

export const menuConfig = [
  { label: "Inicio", path: "/" },
  { label: "Nosotros", path: "/nosotros" },
  {
    label: "Servicios",
    path: "/servicios",
    children: [
      {
        label: "Salud Ocupacional",
        path: "/servicios",
        children: [
          { label: "Audiometría", path: "/servicios/salud-ocupacional/audiometria" },
          { label: "Espirometría", path: "/servicios/salud-ocupacional/espirometria" },
          { label: "Ergometría", path: "/servicios/salud-ocupacional/ergometria" },
          { label: "Optometría", path: "/servicios/salud-ocupacional/optometria" },
          { label: "Oftalmología", path: "/servicios/salud-ocupacional/oftalmologia" },
          { label: "Electrocardiograma", path: "/servicios/salud-ocupacional/electrocardiograma" },
        ],
      },
      { label: "Equipos Médicos", path: "/servicios/importacion-exportacion" },
      
    ],
  },
  { label: "Faq", path:"/faqs"},
  { label: "Contacto", path: "/contacto" },
];

// Sugerido para el botón de acción del Navbar (opcional)
export const ctaConfig = {
  label: "Agenda tu examen",
  path: "/contacto",
};
