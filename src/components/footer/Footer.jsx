


"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { menuConfig } from "@/data/menuConfig";
import { ArrowUp } from "lucide-react";


const Footer = () => {
  const year = new Date().getFullYear();

  const mainLinks = menuConfig.filter(
    (item) => item.label !== "Servicios" && item.label !== "Contacto"
  );

  const services = menuConfig.find((item) => item.label === "Servicios");

  return (
    <footer className="bg-light text-dark border-t border-neutral-gray w-full flex flex-col font-body">
      {/* =====================================================
         FILA 1: BRANDING + ENLACES + SERVICIOS + CONTACTO
      ===================================================== */}
      <div className="w-full border-b border-neutral-gray/60">
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-4 py-12">
          {/* Branding */}
          <div className="flex flex-col pr-spacing-3">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/assets/images/logo.png"
                alt="Logo CO Diagnostic"
                width={160}
                height={60}
                className="w-auto h-auto"
                priority
              />
            </Link>
            <p className="text-dark/70 leading-relaxed text-size-0">
              CO Diagnostic es parte de{" "}
              <span className="text-primary font-semibold">Osteosermed</span>,
              brindando soluciones integrales en salud ocupacional y equipos
              médicos.
            </p>

            <div className="flex items-center gap-2 mt-4">
              <span className="text-dark/70 text-size-3">by</span>
              <Image
                src="/assets/images/logo_osteosermed.jpg"
                alt="Osteosermed"
                width={100}
                height={40}
                className="w-auto h-auto"
              />
            </div>
          </div>

          {/* Enlaces principales */}
          <div>
            <h3 className="font-title text-primary text-size-2 mb-3">
              Enlaces
            </h3>
            <ul className="space-y-2">
              {mainLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.path}
                    className="text-dark/80 hover:text-primary transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contacto"
                  className="text-dark/80 hover:text-primary transition"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="font-title text-primary text-size-2 mb-3">
              Servicios
            </h3>
            <ul className="space-y-2">
              {services?.children?.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.path}
                    className="text-dark/80 hover:text-primary transition"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-title text-primary text-size-2 mb-3">
              Contacto
            </h3>
            <ul className="space-y-1 text-dark/80 text-size-0 leading-relaxed">
              <li>
                📍 Av. 10 de Agosto N48-68, entre Ignacio San María y Corea,
                Quito - Ecuador
              </li>
              <li>📞 0995347284 – 0982461608</li>
              <li>✉️ info@osteosermed.com.ec</li>
              <li>✉️ ventas@osteosermed.com.ec</li>
            </ul>
          </div>
        </div>
      </div>

      {/* =====================================================
         FILA 2: COPYRIGHT + REDES + BOTONES
      ===================================================== */}
      <div className="w-full">
        <div className="w-full max-w-7xl mx-auto flex flex-col-reverse md:flex-row justify-between items-center px-4 py-6 gap-6">
          {/* Copyright */}
          <p className="text-dark/60 text-size-2 md:text-left text-center">
            © {year} Anvetcorp SAS — Todos los derechos reservados.{" "}
            
          </p>

          {/* Redes sociales */}
          <div className="flex items-center justify-center gap-5">
            <Link
              href="https://www.facebook.com/osteosermed"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Image
                src="/assets/icons/facebook.png"
                alt="Facebook"
                width={28}
                height={28}
                className="hover:opacity-80 transition"
              />
            </Link>

            <Link
              href="https://www.instagram.com/osteosermed"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Image
                src="/assets/icons/nstagram.png"
                alt="Instagram"
                width={28}
                height={28}
                className="hover:opacity-80 transition"
              />
            </Link>

            {/* <Link
              href="https://wa.me/593995347284"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <Image
                src="/assets/icons/whatsapp_dark.png"
                alt="WhatsApp"
                width={28}
                height={28}
                className="hover:opacity-80 transition"
              />
            </Link> */}
          </div>

          {/* Botones */}
          <div className="flex items-center justify-end gap-3">
            <Link
              href="/contacto"
              className="btn-outline-primary px-5 py-2 text-size-0"
            >
              Contáctanos
            </Link>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Volver arriba"
              className="p-2 rounded-full bg-primary hover:bg-primary-light text-light transition"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
