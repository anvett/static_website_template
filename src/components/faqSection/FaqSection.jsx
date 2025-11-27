"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQSection = ({ title, subtitle, items, styles = {} }) => {
  const {
    sectionBg,
    containerMax,
    paddingY,
    titleColor,
    titleSize,
    subtitleColor,
    subtitleSize,
    questionColor,
    questionSize,
    answerColor,
    answerSize,
    itemBg,
    itemRounded,
    itemShadow,
    iconColor,
  } = styles;

  // ============================
  // 🔥 ANIMACIONES AQUI ADENTRO
  // ============================

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12, duration: 0.55, ease: "easeOut" },
    }),
  };

  // ============================
  // COMPONENTE
  // ============================

  return (
    <section className={`${sectionBg} w-full ${paddingY}`}>
      <div className={`mx-auto ${containerMax} px-4 sm:px-6`}>

        {/* TÍTULO */}
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className={`text-center font-primary font-bold ${titleColor} ${titleSize}`}
        >
          {title}
        </motion.h2>

        {/* SUBTÍTULO */}
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className={`text-center font-secondary mt-2 mb-spacing-5 ${subtitleColor} ${subtitleSize}`}
        >
          {subtitle}
        </motion.p>

        {/* LISTA */}
        <div className="space-y-4">
          {items.map((faq, index) => (
            <motion.details
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className={`${itemBg} ${itemRounded} ${itemShadow} group px-4 py-3 cursor-pointer transition`}
            >
              <summary
                className={`flex items-center gap-3 font-primary font-semibold list-none ${questionColor} ${questionSize}`}
              >
                <motion.div className="group-open:rotate-180 transition-transform duration-300">
                  <ChevronDown className={`w-5 h-5 ${iconColor}`} />
                </motion.div>

                {faq.question}
              </summary>

              <div
                className={`mt-3 pl-9 pr-2 font-secondary ${answerColor} ${answerSize}`}
              >
                {faq.answer}
              </div>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
