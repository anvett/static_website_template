"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const HeroTextImgButtonAside = ({
  // 🧱 Contenido principal
  title,
  subtitle,
  bulletPoints = [],
  buttonText,
  buttonLink,

  // 🎥 Media
  mediaSrc,
  mediaType = "image",
  imageFit = "object-cover",
  imageRounded = "rounded-custom-20",
  imageShadow = "shadow-lg",

  // 🎨 Estilos generales
  bg = "bg-light",
  textColor = "text-dark",
  titleColor = "text-primary",
  subtitleColor = "text-dark/80",
  bulletColor = "text-dark",

  // 🔠 Tipografías
  titleFont = "font-primary",
  subtitleFont = "font-secondary",
  bulletFont = "font-secondary",
  contentAlign = "text-left",
  titleSize = "text-size-6 md:text-size-8",
  subtitleSize = "text-size-3 md:text-size-4",
  bulletSize = "text-size-2",

  // 🔘 Botón
  buttonStyle = "btn border-none rounded-custom-20 px-8 py-3 text-size-2",
  buttonColor = "bg-secondary text-dark hover:bg-highlight",

  // 🧩 Aside (login u otro componente)
  enableAside = true,
  asideBg = "bg-white",
  asideRounded = "rounded-custom-20",
  asideShadow = "shadow-xl",
  asidePadding = "p-spacing-4",
  asideContent = null,

  // 📐 Layout general
  paddingY = "py-spacing-9",
  containerSpacing = "px-spacing-3 lg:px-spacing-4",
}) => {
  return (
    <section className={`${paddingY} ${bg} w-full`}>
      <div
        className={`
          max-w-[95%] mx-auto 
          flex flex-col lg:flex-row 
          gap-spacing-6 
          ${containerSpacing}
          items-start lg:items-center
        `}
      >
        {/* 1️⃣ TEXTO — 30% en desktop */}
        <motion.div
          className={`
            w-[95%] mx-auto 
            lg:w-[30%]
            flex flex-col justify-center 
            ${contentAlign}
            break-words text-balance
          `}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {title && (
            <h2 className={`${titleColor} ${titleFont} ${titleSize} mb-3`}>
              {title}
            </h2>
          )}

          {subtitle && (
            <h3
              className={`${subtitleColor} ${subtitleFont} ${subtitleSize} mb-spacing-3`}
            >
              {subtitle}
            </h3>
          )}

          {bulletPoints.length > 0 && (
            <ul className="list-disc pl-6 mb-spacing-4">
              {bulletPoints.map((point, index) => (
                <li
                  key={index}
                  className={`${bulletColor} ${bulletFont} ${bulletSize}`}
                >
                  {point}
                </li>
              ))}
            </ul>
          )}

          {/* {buttonText && buttonLink && (
            <Link href={buttonLink} className={`${buttonStyle} ${buttonColor}`}>
              {buttonText}
            </Link>
          )} */}
        </motion.div>

        {/* 2️⃣ MEDIA — 40% en desktop */}
        <motion.div
          className={`
            w-[95%] mx-auto 
            lg:w-[40%]
            flex flex-col justify-center items-center self-center
          `}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div
            className={`
              relative 
              w-full
              max-w-[480px]
              h-[260px] sm:h-[320px] lg:h-[420px]
            `}
          >
            {mediaType === "video" ? (
              <video
                controls
                className={`w-full h-full ${imageFit} ${imageRounded} ${imageShadow}`}
              >
                <source src={mediaSrc} type="video/mp4" />
              </video>
            ) : (
              <Image
                src={mediaSrc}
                alt="Media"
                fill
                sizes="100vw"
                className={`${imageFit} ${imageRounded} ${imageShadow}`}
              />
            )}
          </div>
        </motion.div>

        {/* 3️⃣ ASIDE — 30% en desktop */}
        {enableAside && (
          <motion.div
            className={`
              w-[100%] 
              lg:w-[30%]
              ${asideBg} ${asideRounded} ${asideShadow}
            p-4 sm:p-spacing-4
              flex items-center justify-center
            `}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {asideContent}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default HeroTextImgButtonAside;
