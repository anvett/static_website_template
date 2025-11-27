"use client";

import React from "react";
import ServiceHorizontalCard from "./ServiceHorizontalCard";

const ServiceHorizontalCardGrid = ({
  data = [],
  mode = "icon",

  /* === CONTENEDOR / SECCIÓN === */
  sectionBg = "",
  wrapClasses = "",
  gridClasses = "",
  cols = "grid-cols-1 md:grid-cols-2",
  gap = "gap-10",
  padding = "py-spacing-6",

  /* === TITULO DE LA SECCIÓN === */
  sectionTitle = "",
  sectionSubtitle = "",
  titleAlign = "text-center",
  titleClasses = "text-size-6 font-bold text-primary",
  subtitleClasses = "text-size-2 text-dark/70 mt-2",

  /* === TODAS LAS PROPS DEL CARD === */
  ...cardProps
}) => {
  return (
    <section className={`${sectionBg} ${wrapClasses}`}>
      {/* === TITULO DE LA SECCIÓN === */}
      {(sectionTitle || sectionSubtitle) && (
        <div className={`mb-spacing-4 ${titleAlign}`}>
          {sectionTitle && (
            <h2 className={`${titleClasses}`}>
              {sectionTitle}
            </h2>
          )}
          {sectionSubtitle && (
            <p className={`${subtitleClasses}`}>
              {sectionSubtitle}
            </p>
          )}
        </div>
      )}

      {/* === GRID === */}
      <div className={`grid ${cols} ${gap} ${padding} ${gridClasses}`}>
        {data.map((item) => (
          <ServiceHorizontalCard
            key={item.id || item.title}
            title={item.title}
            description={item.description}
            link={item.link}
            icon={item.icon}
            image={item.image}
            mode={mode}
            {...cardProps}
          />
        ))}
      </div>
    </section>
  );
};

export default ServiceHorizontalCardGrid;
