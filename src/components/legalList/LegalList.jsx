"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";

const LegalList = ({ config, items }) => {
  const {
    title,
    subtitle,

    // Layout
    bgColor,
    paddingY,
    paddingX,
    containerMax,

    // Título
    titleColor,
    titleSize,
    titleFont,
    titleWeight,
    titleMargin,

    // Subtítulo
    subtitleColor,
    subtitleFont,
    subtitleSize,
    subtitleMargin,

    // Items
    itemGap,
    iconColor,
    iconBg,
    iconPadding,
    iconRounded,
    iconSize,

    textColor,
    textFont,
    textSize,
    textMargin,

    enableMotion,
  } = config;

  return (
    <section className={`${bgColor} ${paddingY} ${paddingX}`}>
      <div className={`${containerMax}`}>
        {/* TÍTULO */}
        <motion.h2
          initial={enableMotion ? { opacity: 0, y: 30 } : {}}
          whileInView={enableMotion ? { opacity: 1, y: 0 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`${titleColor} ${titleSize} ${titleFont} ${titleWeight} ${titleMargin}`}
        >
          {title}
        </motion.h2>

        {/* SUBTÍTULO */}
        {subtitle && (
          <motion.p
            initial={enableMotion ? { opacity: 0, y: 20 } : {}}
            whileInView={enableMotion ? { opacity: 1, y: 0 } : {}}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`${subtitleColor} ${subtitleFont} ${subtitleSize} ${subtitleMargin}`}
          >
            {subtitle}
          </motion.p>
        )}

        {/* LISTA */}
        <div className={`flex flex-col ${itemGap}`}>
          {items.map((item) => {
            const IconComponent = Icons[item.icon];

            return (
              <motion.div
                key={item.id}
                initial={enableMotion ? { opacity: 0, y: 40 } : {}}
                whileInView={enableMotion ? { opacity: 1, y: 0 } : {}}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-start gap-4"
              >
                {/* ÍCONO */}
                <div
                  className={`${iconBg} ${iconPadding} ${iconRounded} flex items-center justify-center`}
                >
                  {IconComponent && (
                    <IconComponent
                      size={iconSize}
                      className={`${iconColor}`}
                    />
                  )}
                </div>

                {/* TEXTO */}
                <div>
                  <h3
                    className={`${textColor} ${textFont} ${textSize} font-semibold`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`${textColor} ${textFont} ${textMargin}`}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LegalList;
