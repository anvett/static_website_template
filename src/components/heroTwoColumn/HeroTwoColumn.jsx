"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const HeroTwoColumn = ({
  // 🖼 Fondo
  backgroundImage = "/assets/images/hero/hero.jpg",

  // 🏷 Título principal
  mainTitle,
  attentionText = "",

  // 🌿 COLUMNA IZQUIERDA
  leftHeading = "",
  leftTitle = "",
  leftDescription = "",
  leftButtonText = "",
  leftButtonLink = "/",
  leftContent,

  // ☕ COLUMNA DERECHA
  rightHeading = "",
  rightTitle = "",
  rightDescription = "",
  rightButtonText = "",
  rightButtonLink = "/",
  rightContent,

  // 🎨 ESTILOS GENERALES
  textColor = "text-light",
  titleColor = "text-accent",
  overlayColor = "bg-dark/60",
  overlayOpacity = "opacity-50",

  // 🔠 TIPOGRAFÍA Y TAMAÑOS NUEVOS
  leftTitleSize = "text-size-6 md:text-size-7",
  rightTitleSize = "text-size-6 md:text-size-7",
  leftDescSize = "text-size-2 md:text-size-3",
  rightDescSize = "text-size-2 md:text-size-3",
  leftTitleFont = "font-primary",
  rightTitleFont = "font-primary",
  leftDescFont = "font-secondary",
  rightDescFont = "font-secondary",
  headingFont = "font-secondary",

  // 🔘 BOTÓN PERSONALIZABLE
  buttonStyle = "bg-secondary hover:bg-highlight text-dark",
  buttonPadding = "px-8 py-3",
  buttonRounded = "rounded-custom-20",
  buttonShadow = "shadow-md",
  buttonSize = "text-size-2",

  // 🧭 LAYOUT
  contentPadding = "px-spacing-3 py-spacing-10 md:px-spacing-6",
  maxWidth = "max-w-7xl",
  gapColumns = "gap-spacing-5",
  reverseColumns = false,
  textAlign = "text-left",

  // 📐 ALTURAS RESPONSIVE
  sectionHeightMobile = "min-h-[90vh]",
  sectionHeightDesktop = "min-h-screen",

  // ✨ Animación
  motionVariant = "fade-up",
}) => {
  const variants = {
    "fade-up": {
      hidden: { opacity: 0, y: 40 },
      visible: { opacity: 1, y: 0 },
    },
    "fade-in": {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
  };

  return (
    <section
      className={`
        relative w-full flex flex-col items-center justify-center overflow-hidden  py-spacing-2
        ${sectionHeightMobile} lg:${sectionHeightDesktop}
      `}
    >
      {/* 🖼 Fondo */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* 🔳 Overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
      ></div>

      {/* 🏷 Título Principal */}
      <motion.div
        className="relative z-10 text-center px-6 md:px-12 mt-10 md:mt-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        variants={variants[motionVariant]}
      >
        <h1
          className={`text-size-7 md:text-size-9 font-extrabold drop-shadow-lg ${titleColor}`}
        >
          {mainTitle}
        </h1>

        {attentionText && (
          <p
            className={`mt-4 text-size-3 md:text-size-4 font-medium tracking-wide ${textColor}`}
          >
            {attentionText}
          </p>
        )}
      </motion.div>

      {/* 🌗 CONTENIDO PRINCIPAL */}
      <div
        className={`
          relative z-10 w-full ${maxWidth} mx-auto 
          flex flex-col ${gapColumns} lg:flex-row items-start justify-center mt-1 lg:mt-1 
          ${contentPadding}
        `}
      >
        {/* COLUMNA IZQUIERDA */}
        <motion.div
          className={`
            w-full lg:w-1/2 flex flex-col 
            ${textAlign === "center" ? "items-center text-center" : ""}
            ${textAlign === "left" ? "items-start text-left" : ""}
            ${textAlign === "right" ? "items-end text-right" : ""}
            px-6 md:px-10
          `}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          variants={variants[motionVariant]}
        >
          {leftContent ? (
            leftContent
          ) : (
            <>
              {leftHeading && (
                <p
                  className={`uppercase tracking-wide mb-3 ${headingFont} ${textColor}`}
                >
                  {leftHeading}
                </p>
              )}

              {leftTitle && (
                <h2
                  className={`${leftTitleSize} ${leftTitleFont} font-bold mb-4 ${titleColor}`}
                >
                  {leftTitle}
                </h2>
              )}

              {leftDescription && (
                <p
                  className={`${leftDescFont} ${leftDescSize} mb-6 ${textColor}`}
                >
                  {leftDescription}
                </p>
              )}

              {leftButtonText && (
                <Link
                  href={leftButtonLink}
                  className={`
                    ${buttonStyle} ${buttonPadding} ${buttonRounded} 
                    ${buttonShadow} ${buttonSize} font-semibold transition duration-300
                  `}
                >
                  {leftButtonText}
                </Link>
              )}
            </>
          )}
        </motion.div>

        {/* DIVISOR CENTRAL */}
        <div className="hidden lg:block h-96 border-l border-light/40 mx-10"></div>

        {/* COLUMNA DERECHA */}
        <motion.div
          className={`
            w-full lg:w-1/2 flex flex-col 
            ${textAlign === "center" ? "items-center text-center" : ""}
            ${textAlign === "left" ? "items-start text-left" : ""}
            ${textAlign === "right" ? "items-end text-right" : ""}
            px-6 md:px-10
          `}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          variants={variants[motionVariant]}
        >
          {rightContent ? (
            rightContent
          ) : (
            <>
              {rightHeading && (
                <p
                  className={`uppercase tracking-wide mb-3 ${headingFont} ${textColor}`}
                >
                  {rightHeading}
                </p>
              )}

              {rightTitle && (
                <h2
                  className={`${rightTitleSize} ${rightTitleFont} font-bold mb-4 ${titleColor}`}
                >
                  {rightTitle}
                </h2>
              )}

              {rightDescription && (
                <p
                  className={`${rightDescFont} ${rightDescSize} mb-6 ${textColor}`}
                >
                  {rightDescription}
                </p>
              )}

              {rightButtonText && (
                <Link
                  href={rightButtonLink}
                  className={`
                    ${buttonStyle} ${buttonPadding} ${buttonRounded} 
                    ${buttonShadow} ${buttonSize} font-semibold transition duration-300
                  `}
                >
                  {rightButtonText}
                </Link>
              )}
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroTwoColumn;
