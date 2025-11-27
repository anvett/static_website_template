"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icons from "lucide-react";
import { motion } from "framer-motion";

const ServiceHorizontalCard = ({
  title,
  description,
  link,
  icon,
  image,
  mode = "icon", // "icon" | "image"

  /* === CONTROL DEL CARD === */
  cardBg = "bg-light",
  cardBorder = "border border-neutral-gray",
  cardShadow = "shadow-soft",
  cardPadding = "p-6",
  cardRounded = "rounded-2xl",

  /* === TEXTO === */
  titleColor = "text-primary",
  titleSize = "text-size-4",
  descColor = "text-dark/70",
  descSize = "text-size-1",

  /* === BOTÓN === */
  buttonAlign = "text-center sm:text-left",
  buttonWidth = "w-auto",

  /* === MEDIA (ICONO / IMAGEN) === */
  iconColor = "text-primary",
  iconSize = "w-20 h-20",
  imageClasses = "",
  mediaContainerClasses = "",

  /* === CONTENEDORES EXTRA === */
  containerClasses = "",
  textContainerClasses = "",
}) => {
  const LucideIcon = icon ? Icons[icon] : null;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`group flex flex-col sm:flex-row items-center sm:items-start gap-6
        ${cardBg} ${cardBorder} ${cardShadow} ${cardPadding} ${cardRounded}
        hover:shadow-xl hover:border-primary/30 transition-all duration-300
        ${containerClasses}`}
    >
      {/* === MEDIA (ICONO O IMAGEN) === */}
      <div
        className={`w-full sm:w-40 h-40 flex items-center justify-center overflow-hidden rounded-xl ${mediaContainerClasses}`}
      >
        {mode === "image" && image ? (
          <Image
            src={image}
            width={300}
            height={300}
            alt={title}
            className={`w-full h-full object-cover rounded-xl ${imageClasses}`}
          />
        ) : LucideIcon ? (
          <LucideIcon
            className={`${iconSize} ${iconColor} group-hover:text-primary-light transition-all duration-300`}
          />
        ) : (
          <div className="w-20 h-20 rounded-xl bg-accent/40" />
        )}
      </div>

      {/* === TEXTO === */}
      <div
        className={`flex flex-col justify-between w-full
          text-center sm:text-left ${textContainerClasses}`}
      >
        <div>
          <h3
            className={`${titleSize} font-bold ${titleColor} group-hover:text-secondary transition-colors duration-300`}
          >
            {title}
          </h3>

          <p className={`${descSize} mt-2 leading-relaxed ${descColor}`}>
            {description}
          </p>
        </div>

        {/* === BOTÓN === */}
        <div className={`mt-5 ${buttonAlign}`}>
          <Link
            href={link}
            className={`btn-primary px-6 py-2 rounded-xl inline-block text-size-1 ${buttonWidth}`}
          >
            Ver servicio
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceHorizontalCard;
