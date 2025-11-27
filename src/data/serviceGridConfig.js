import { Ear, Wind, Eye, Activity, HeartPulse, ClipboardCheck  } from "lucide-react";
import { servicesData } from "@/data/servicesData";

export const servicesGridConfig = {
  /* ────────────────────────────────────────────────
     CONTENIDO
  ───────────────────────────────────────────────── */
  title: "Servicios destacados",
  items: servicesData,

  /* ────────────────────────────────────────────────
     FONDO / BACKGROUND (Opcional)
  ───────────────────────────────────────────────── */
  bgImage: "",                // Ej: "/assets/images/backgrounds/medical-bg.jpg"
  bgImageClass: "bg-cover bg-center bg-no-repeat",

  enableBgOverlay: false,     // Activa overlay
  bgOverlayColor: "bg-dark",  // ej: "bg-dark/40"
  bgOverlayOpacity: "opacity-40",

  /* ────────────────────────────────────────────────
     LAYOUT GENERAL
  ───────────────────────────────────────────────── */
  bgColor: "bg-transparent",
  paddingY: "py-spacing-10 md:py-spacing-16",
  paddingX: "px-spacing-2 sm:px-spacing-4 lg:px-spacing-6",
  containerMax: "max-w-7xl",
  sectionClasses: "",
  gap: "gap-6",

  /* Columnas */
  cols: "grid-cols-1",
  colsSm: "sm:grid-cols-2",
  colsMd: "md:grid-cols-3",
  colsLg: "lg:grid-cols-3",
  colsXl: "xl:grid-cols-3",

  /* ────────────────────────────────────────────────
     TÍTULO
  ───────────────────────────────────────────────── */
  titleColor: "text-light",
  titleSize: "text-size-6 md:text-size-8",
  titleFont: "font-primary",
  titleWeight: "font-bold",
  titleMargin: "mb-spacing-6",

  /* ────────────────────────────────────────────────
     TARJETAS
  ───────────────────────────────────────────────── */
  cardBg: "bg-light",
  cardTextColor: "text-primary",
  cardRounded: "rounded-custom-20",
  cardShadow: "shadow-md",
  cardHover: "hover:shadow-lg hover:-translate-y-1",
  cardPadding: "p-spacing-4",
  cardClasses: "transition-all duration-300",

  /* ────────────────────────────────────────────────
     ICONOS
  ───────────────────────────────────────────────── */
  icons: {
    Ear,
    Wind,
    Eye,
    Activity,
    HeartPulse,
    ClipboardCheck,
  },

  /* A) Control con Tailwind */
  iconSizeClass: "text-size-10 md:text-size-12",

  /* B) Control numérico opcional (sobrescribe tamaños) */
  iconSize: 48, // Ej: 48

  iconColor: "text-primary",
  iconWrapperBg: "bg-accent",
  iconWrapperPadding: "p-4",
  iconWrapperRounded: "rounded-full",

  /* ────────────────────────────────────────────────
     ANIMACIONES
  ───────────────────────────────────────────────── */
  enableMotion: true,

  motionTitle: {
    initial: { opacity: 0, y: -30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  },

  motionItem: {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  },
};


/*--------------------------------------------------------------------------
----------------------------------------------------------------------------
----------------------------------------------------------------------------
Valores CO Diagnostic
----------------------------------------------------------------------------
----------------------------------------------------------------------------
---------------------------------------------------------------------------*/

import { Star, ShieldCheck, Lightbulb, Handshake, Target } from "lucide-react";
import { valoresData } from "@/data/valoresData"; // Ajusta la ruta si lo guardas en otro archivo

export const servicesGridConfigValores = {
  /* ────────────────────────────────────────────────
     CONTENIDO
  ───────────────────────────────────────────────── */
  title: "Nuestros Valores",
  items: valoresData,

  /* ────────────────────────────────────────────────
     FONDO / BACKGROUND
  ───────────────────────────────────────────────── */
  bgImage: "",
  bgImageClass: "bg-cover bg-center bg-no-repeat",

  enableBgOverlay: false,
  bgOverlayColor: "bg-dark",
  bgOverlayOpacity: "opacity-40",

  /* ────────────────────────────────────────────────
     LAYOUT GENERAL
  ───────────────────────────────────────────────── */
  bgColor: "bg-gradient-co-4",
  paddingY: "py-spacing-10 md:py-spacing-16",
  paddingX: "px-spacing-2 sm:px-spacing-4 lg:px-spacing-6",
  containerMax: "max-w-7xl",
  sectionClasses: "",
  gap: "gap-6",

  cols: "grid-cols-1",
  colsSm: "sm:grid-cols-2",
  colsMd: "md:grid-cols-3",
  colsLg: "lg:grid-cols-5",
  colsXl: "xl:grid-cols-5",

  /* ────────────────────────────────────────────────
     TÍTULO
  ───────────────────────────────────────────────── */
  titleColor: "text-light",
  titleSize: "text-size-6 md:text-size-8",
  titleFont: "font-primary",
  titleWeight: "font-bold",
  titleMargin: "mb-spacing-6",

  /* ────────────────────────────────────────────────
     TARJETAS
  ───────────────────────────────────────────────── */
  cardBg: "bg-light",
  cardTextColor: "text-dark",
  cardRounded: "rounded-custom-20",
  cardShadow: "shadow-md",
  cardHover: "hover:shadow-lg hover:-translate-y-1",
  cardPadding: "p-spacing-4",
  cardClasses: "transition-all duration-300",

  /* ────────────────────────────────────────────────
     ICONOS (SIN REPETIDOS)
  ───────────────────────────────────────────────── */
  icons: {
    Star,
    ShieldCheck,
    Lightbulb,
    Handshake,
    Target,
  },

  iconSizeClass: "text-size-10 md:text-size-12",
  iconSize: 48,

  iconColor: "text-primary",
  iconWrapperBg: "bg-accent",
  iconWrapperPadding: "p-4",
  iconWrapperRounded: "rounded-full",

  /* ────────────────────────────────────────────────
     ANIMACIONES
  ───────────────────────────────────────────────── */
  enableMotion: true,

  motionTitle: {
    initial: { opacity: 0, y: -30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  },

  motionItem: {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  },
};



