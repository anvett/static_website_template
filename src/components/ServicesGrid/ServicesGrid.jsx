"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";

/**
 * ServicesGrid — versión final con estructura de 3 capas:
 * 
 * Capa 1 (fondo):  background-image absoluto
 * Capa 2 (overlay): color con opacidad
 * Capa 3 (contenido): padding visible SIEMPRE
 */

const ServicesGrid = ({
  /* ────────────────────────────────────────────────
     CONTENIDO
  ───────────────────────────────────────────────── */
  title = "Servicios destacados",
  items = [],

  /* ────────────────────────────────────────────────
     FONDO / BACKGROUND
  ───────────────────────────────────────────────── */
  bgImage = "",
  bgImageClass = "bg-cover bg-center bg-no-repeat",
  enableBgOverlay = false,
  bgOverlayColor = "bg-dark",
  bgOverlayOpacity = "opacity-40",

  /* ────────────────────────────────────────────────
     LAYOUT GENERAL
  ───────────────────────────────────────────────── */
  bgColor = "bg-light",
  paddingY = "py-spacing-9",
  paddingX = "px-spacing-2 sm:px-spacing-4 lg:px-spacing-6",
  containerMax = "max-w-7xl",
  sectionClasses = "",
  gap = "gap-6",

  cols = "grid-cols-1",
  colsSm = "sm:grid-cols-2",
  colsMd = "md:grid-cols-3",
  colsLg = "lg:grid-cols-3",
  colsXl = "xl:grid-cols-6",

  /* ────────────────────────────────────────────────
     TÍTULO
  ───────────────────────────────────────────────── */
  titleColor = "text-primary",
  titleSize = "text-size-6 md:text-size-8",
  titleFont = "font-primary",
  titleWeight = "font-bold",
  titleMargin = "mb-spacing-6",

  /* ────────────────────────────────────────────────
     TARJETAS
  ───────────────────────────────────────────────── */
  cardBg = "bg-light",
  cardTextColor = "text-dark",
  cardRounded = "rounded-custom-20",
  cardShadow = "shadow-md",
  cardHover = "hover:shadow-lg hover:-translate-y-1",
  cardPadding = "p-spacing-4",
  cardClasses = "transition-all duration-300",

  /* ────────────────────────────────────────────────
     ICONOS
  ───────────────────────────────────────────────── */
  icons = {},

  iconSizeClass = "text-size-10",
  iconSize = null,

  iconColor = "text-primary",
  iconWrapperBg = "bg-accent",
  iconWrapperPadding = "p-4",
  iconWrapperRounded = "rounded-full",

  /* ────────────────────────────────────────────────
     ANIMACIONES
  ───────────────────────────────────────────────── */
  enableMotion = true,

  motionTitle = {
    initial: { opacity: 0, y: -30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  },

  motionItem = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  },
}) => {
  const [ref] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden ${bgColor} ${paddingY} ${paddingX} ${sectionClasses}`}
    >
      {/* ╔══════════════════════════════════════════════╗
         ║ CAPA 1 — IMAGEN DE FONDO                     ║
         ╚══════════════════════════════════════════════╝ */}
      {bgImage && (
        <div
          className={`absolute inset-0 ${bgImageClass}`}
          style={{ backgroundImage: `url(${bgImage})` }}
        />
      )}

      {/* ╔══════════════════════════════════════════════╗
         ║ CAPA 2 — OVERLAY                             ║
         ╚══════════════════════════════════════════════╝ */}
      {enableBgOverlay && (
        <div className={`absolute inset-0 ${bgOverlayColor} ${bgOverlayOpacity}`} />
      )}

      {/* ╔══════════════════════════════════════════════╗
         ║ CAPA 3 — CONTENIDO (padding visible SIEMPRE) ║
         ╚══════════════════════════════════════════════╝ */}
      <div className={`${containerMax} mx-auto relative z-10`}>
        
        {/* TÍTULO */}
        {enableMotion ? (
          <motion.h2
            className={`${titleFont} ${titleSize} ${titleWeight} ${titleColor} ${titleMargin} text-center`}
            {...motionTitle}
          >
            {title}
          </motion.h2>
        ) : (
          <h2 className={`${titleFont} ${titleSize} ${titleWeight} ${titleColor} ${titleMargin} text-center`}>
            {title}
          </h2>
        )}

        {/* GRID */}
        <div className={`grid ${cols} ${colsSm} ${colsMd} ${colsLg} ${colsXl} ${gap}`}>
          {items.map((item, index) => {
            const IconComp = icons[item.icon];

            return (
              <motion.div
                key={item.id || index}
                className={`${cardBg} ${cardTextColor} ${cardRounded} ${cardShadow} ${cardHover} ${cardPadding} ${cardClasses} h-full flex flex-col justify-between`}
                {...(enableMotion ? motionItem : {})}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* HEADER */}
                <div>
                  {IconComp && (
                    <div className="flex items-center justify-center mb-spacing-2">
                      <div className={`${iconWrapperBg} ${iconWrapperPadding} ${iconWrapperRounded}`}>
                        <IconComp
                          className={`${iconColor} ${iconSizeClass}`}
                          style={iconSize ? { width: iconSize, height: iconSize } : {}}
                        />
                      </div>
                    </div>
                  )}

                  <h3 className="font-primary text-size-3 md:text-size-4 font-semibold mb-2 text-center">
                    {item.title}
                  </h3>

                  {item.description && (
                    <p className="font-secondary text-size-1 md:text-size-2 text-dark/80 mb-spacing-2 text-center">
                      {item.description}
                    </p>
                  )}
                </div>

                {/* FOOTER — "Ver más" alineado SIEMPRE */}
                {item.link && (
                  <div className="text-center mt-auto pt-spacing-2">
                    <Link href={item.link} className="text-primary underline text-size-1">
                      Ver más
                    </Link>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
