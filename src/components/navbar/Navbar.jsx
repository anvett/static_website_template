

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { menuConfig, ctaConfig } from "@/data/menuConfig";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const toggleDrawer = () => setOpen(!open);

  return (
    <header className="sticky top-0 z-50 w-full navbar-blur shadow-sm backdrop-blur-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:py-4">
        {/* ===== LOGO ===== */}
        <Link href="/" aria-label="Inicio" className="flex items-center gap-2">
          <Image
            src="/assets/images/logo.png"
            alt="Logo CO Diagnostic"
            width={160}
            height={60}
            priority
            className=""
          />
        </Link>

        {/* ===== MENU DESKTOP ===== */}
        <ul className="hidden md:flex items-center gap-8 font-body">
          {menuConfig.map((item) => (
            <li key={item.label} className="relative group">
              {/* Nivel 1 */}
              <Link href={item.path} className="link-primary">
                {item.label}
              </Link>

              {/* Submenú nivel 2 */}
              {item.children && (
                <ul className="absolute left-0 mt-2 w-64 bg-light rounded-2xl shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300">
                  {item.children.map((subItem) => (
                    <li key={subItem.label} className="relative group/sub">
                      <Link
                        href={subItem.path}
                        className="block px-5 py-3 text-dark hover:bg-accent rounded-lg"
                      >
                        {subItem.label}
                      </Link>

                      {/* Submenú nivel 3 (si existe) */}
                      {subItem.children && (
                        <ul className="absolute left-full top-0 ml-1 mt-0 w-64 bg-light rounded-2xl shadow-lg opacity-0 group-hover/sub:opacity-100 invisible group-hover/sub:visible transition-all duration-300">
                          {subItem.children.map((thirdItem) => (
                            <li key={thirdItem.label}>
                              <Link
                                href={thirdItem.path}
                                className="block px-5 py-3 text-dark hover:bg-accent rounded-lg"
                              >
                                {thirdItem.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        {/* ===== BOTÓN CTA (DESKTOP) ===== */}
        <div className="hidden md:flex">
          <Link href={ctaConfig.path} className="btn-secondary px-6 py-2">
            {ctaConfig.label}
          </Link>
        </div>

        {/* ===== BOTÓN HAMBURGUESA (MOBILE) ===== */}
        <button
          aria-label="Abrir menú"
          onClick={toggleDrawer}
          className="md:hidden text-primary hover:text-secondary transition"
        >
          {/* Ícono menú sin dependencia externa */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-7 h-7"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>

      {/* ===== DRAWER MOBILE ===== */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-light shadow-2xl transform transition-transform duration-300 z-50 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-accent">
          <Image
            src="/assets/images/logo.png"
            alt="Logo CO Diagnostic"
            width={140}
            height={50}
            className="h-auto w-auto"
          />
          <button
            onClick={toggleDrawer}
            aria-label="Cerrar menú"
            className="text-dark hover:text-secondary"
          >
            ✕
          </button>
        </div>

        <ul className="flex flex-col font-body p-6 gap-4 overflow-y-auto">
          {menuConfig.map((item) => (
            <li key={item.label}>
              <Link
                href={item.path}
                onClick={toggleDrawer}
                className="link-primary block"
              >
                {item.label}
              </Link>

              {/* Nivel 2 (mobile) */}
              {item.children && (
                <ul className="ml-4 border-l border-accent pl-3 mt-2 space-y-2">
                  {item.children.map((subItem) => (
                    <li key={subItem.label}>
                      <Link
                        href={subItem.path}
                        onClick={toggleDrawer}
                        className="text-dark hover:text-secondary block"
                      >
                        {subItem.label}
                      </Link>

                      {/* Nivel 3 (mobile) */}
                      {subItem.children && (
                        <ul className="ml-4 border-l border-accent pl-3 mt-1 space-y-1">
                          {subItem.children.map((thirdItem) => (
                            <li key={thirdItem.label}>
                              <Link
                                href={thirdItem.path}
                                onClick={toggleDrawer}
                                className="text-dark/90 hover:text-secondary block"
                              >
                                {thirdItem.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}

          {/* CTA MOBILE */}
          <li className="pt-4">
            <Link
              href={ctaConfig.path}
              onClick={toggleDrawer}
              className="btn-primary w-full text-center block"
            >
              {ctaConfig.label}
            </Link>
          </li>
        </ul>
      </div>

      {/* Fondo oscuro al abrir drawer */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={toggleDrawer}
        ></div>
      )}
    </header>
  );
};

export default Navbar;
