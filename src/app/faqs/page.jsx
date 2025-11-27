import React from "react";

// COMPONENTES
import FAQSection from "@/components/faqSection/FaqSection";
import QuoteSection from "@/components/QuoteSection/QuoteSection";
import CallToAction from "@/components/CallToAction/CallToAction";

// DATA
import { faqData } from "@/data/faqData";
import { faqStyles } from "@/data/faqStyles";

export const metadata = {
  title: "Preguntas Frecuentes | CO Diagnostic",
  description:
    "Encuentra respuestas rápidas y claras sobre nuestros servicios médicos ocupacionales, diagnósticos clínicos y procesos de atención.",
};

export default function FAQPage() {
  return (
    <main className="w-full overflow-hidden">

      {/* ==========================================================
          FAQ SECTION
      ========================================================== */}
      <FAQSection
        title="Preguntas Frecuentes"
        subtitle="Resolviendo tus dudas sobre nuestros servicios de salud ocupacional y diagnósticos clínicos."
        items={faqData}
        styles={faqStyles}
      />

      {/* ==========================================================
          QUOTE SECTION
      ========================================================== */}
      <QuoteSection
        quote="Responder tus preguntas es el primer paso para brindarte una atención transparente y confiable."
        author="CO Diagnostic — Salud y Diagnóstico"
        bgColor="bg-gradient-co-8"
        textColor="text-dark"
        accentColor="text-dark"
        fontSize="text-size-5 md:text-size-7"
        paddingY="py-spacing-10"
        align="center"
        animation="fade-up"
      />

      {/* ==========================================================
          CALL TO ACTION
      ========================================================== */}
      <CallToAction
        title="¿Necesitas más información?"
        subtitle="Nuestro equipo está listo para ayudarte con cualquier consulta adicional."
        buttonText="Contáctanos"
        buttonLink="/contacto"
        icon=""
        bgImage="/assets/images/cta/cta-faq.jpg"
        overlayColor="rgba(0,0,0,0.55)"
        bgColor="bg-primary"
        paddingY="py-spacing-8 md:py-spacing-10"
        align="center"
        titleFont="font-primary"
        subtitleFont="font-secondary"
        titleSize="text-size-7 md:text-size-9 font-bold"
        subtitleSize="text-size-3 md:text-size-4"
        titleColor="text-light"
        subtitleColor="text-light/90"
        maxWidth="max-w-3xl"
        buttonBg="bg-secondary"
        buttonTextColor="text-light"
        buttonHoverBg="hover:bg-highlight hover:text-dark"
        buttonFont="font-secondary"
        buttonSize="text-size-2"
        buttonRounded="rounded-custom-20"
        buttonPadding="px-spacing-2 py-2"
        buttonShadow="shadow-md hover:shadow-lg"
        buttonGap="gap-2"
        buttonIconSize="text-size-3"
        motionOptions={{
          initial: { opacity: 0, y: 40 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.8, ease: "easeInOut" },
        }}
      />

    </main>
  );
}
