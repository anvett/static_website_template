"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const Hero = ({
  /* =====================================================================
     CONTENIDO
  ===================================================================== */
  title = "Hero Title",
  subtitle = "Hero Subtitle",
  backgroundImage = "/assets/images/hero/default.jpg",
  altText = "Hero background image",
  buttonText = "",
  buttonLink = "/",
  buttonIcon = "",

  /* =====================================================================
     GRADIENT / OVERLAY
  ===================================================================== */
  leftColor = "", // "#254D95"
  rightColor = "", // "#4E9D6E"
  overlayOpacity = 0.45,

  /* =====================================================================
     ALINEACIÓN
     Valores: "start" | "center" | "end"
  ===================================================================== */
  align = "center",

  /* =====================================================================
     COLORES DE TEXTO — MOBILE
  ===================================================================== */
  titleColorMobile = "text-light",
  subtitleColorMobile = "text-light/90",

  /* =====================================================================
     COLORES DE TEXTO — DESKTOP
  ===================================================================== */
  titleColorDesktop = "text-light",
  subtitleColorDesktop = "text-light/90",

  /* =====================================================================
     COLORES DE BOTÓN — MOBILE
  ===================================================================== */
  buttonTextColorMobile = "text-dark",
  buttonBgColorMobile = "bg-accent",

  /* =====================================================================
     COLORES DE BOTÓN — DESKTOP
  ===================================================================== */
  buttonTextColorDesktop = "text-dark",
  buttonBgColorDesktop = "bg-secondary",

  /* =====================================================================
     TIPOGRAFÍA / CLASES DE TEXTO — MOBILE
  ===================================================================== */
  titleClassMobile = "font-primary text-size-4 sm:text-size-5 md:text-size-8 font-bold leading-tight drop-shadow-md max-w-4xl",
  subtitleClassMobile = "font-secondary text-size-2 sm:text-size-4 md:text-size-5 mt-4 max-w-2xl drop-shadow-sm",

  /* =====================================================================
     TIPOGRAFÍA / CLASES DE TEXTO — DESKTOP
  ===================================================================== */
  titleClassDesktop = "font-primary text-size-7 lg:text-size-9 font-bold max-w-4xl leading-tight",
  subtitleClassDesktop = "font-secondary text-size-4 lg:text-size-5 mt-4 max-w-2xl",

  /* =====================================================================
     PADDING / ESPACIADOS — MOBILE
  ===================================================================== */
  mobilePaddingX = "px-6",
  mobilePaddingY = "pb-spacing-3 pt-spacing-6 sm:pt-spacing-9 md:pt-spacing-12",

  /* =====================================================================
     PADDING / ESPACIADOS — DESKTOP
  ===================================================================== */
  desktopPaddingX = "px-1 md:px-spacing-6",
  desktopPaddingY = "pt-spacing-8 sm:pt-spacing-12 lg:pt-spacing-16",

  /* =====================================================================
     CLASES DEL BOTÓN — COMPLETAS
  ===================================================================== */
  buttonClassMobile = "btn border-none rounded-custom-20 px-8 py-3 font-semibold text-size-1 sm:text-size-3 transition duration-300 hover:bg-highlight hover:text-light",
  buttonClassDesktop = "btn border-none rounded-custom-20 px-8 py-3 text-size-2 transition duration-300 hover:bg-highlight hover:text-light",

  /* =====================================================================
     CLASE EXTRA PARA TODA LA SECCIÓN
  ===================================================================== */
  sectionClassName = "relative w-full overflow-hidden",
}) => {
  return (
    <section className={sectionClassName}>
      {/* ======================================================================================
          MOBILE (HASTA 1300PX)
      ====================================================================================== */}
      <div className="block xl:hidden relative w-full">
        {/* 🖼 Imagen */}
        <Image
          src={backgroundImage}
          alt={altText}
          priority
          sizes="100vw"
          width={1920}
          height={1080}
          className="w-full xxs:min-h-[70vh] xs:min-h-[50vh] block"
        />

        {/* 🌗 Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              leftColor && rightColor
                ? `linear-gradient(135deg, ${leftColor} 45%, ${rightColor} 55%)`
                : `rgba(0, 0, 0, ${overlayOpacity})`,
          }}
        />

        {/* 🔤 Texto */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center text-center ${mobilePaddingX} ${mobilePaddingY}`}
        >
          <motion.h1
            className={`${titleClassMobile} ${titleColorMobile}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {title}
          </motion.h1>

          <motion.h2
            className={`${subtitleClassMobile} ${subtitleColorMobile}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {subtitle}
          </motion.h2>

          {buttonText && (
            <motion.div
              className="mt-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
            >
              <Link
                href={buttonLink}
                className={`${buttonClassMobile} ${buttonBgColorMobile} ${buttonTextColorMobile}`}
              >
                {buttonIcon && <span className="mr-2">{buttonIcon}</span>}
                {buttonText}
              </Link>
            </motion.div>
          )}
        </div>
      </div>

      {/* ======================================================================================
          DESKTOP (1300PX EN ADELANTE)
      ====================================================================================== */}
      <div className="hidden xl:flex relative min-h-screen w-full items-center justify-center overflow-hidden">
        {/* 🖼 Imagen */}
        <Image
          src={backgroundImage}
          alt={altText}
          fill
          priority
          quality={100}
          className="object-cover object-center w-full h-full"
          sizes="100vw"
          style={{
            imageRendering: "auto",
            transform: "translateZ(0)",
          }}
        />

        {/* 🌗 Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              leftColor && rightColor
                ? `linear-gradient(135deg, ${leftColor} 45%, ${rightColor} 55%)`
                : `rgba(0, 0, 0, ${overlayOpacity})`,
          }}
        />

        {/* 🔤 Texto */}
        <div
          className={`relative z-10 flex flex-col items-${align} text-${align} ${desktopPaddingX} ${desktopPaddingY}`}
        >
          <motion.h1
            className={`${titleClassDesktop} ${titleColorDesktop}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {title}
          </motion.h1>

          <motion.h2
            className={`${subtitleClassDesktop} ${subtitleColorDesktop}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {subtitle}
          </motion.h2>

          {buttonText && (
            <motion.div
              className="mt-spacing-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
            >
              <Link
                href={buttonLink}
                className={`${buttonClassDesktop} ${buttonBgColorDesktop} ${buttonTextColorDesktop}`}
              >
                {buttonIcon && <span className="mr-2">{buttonIcon}</span>}
                {buttonText}
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
