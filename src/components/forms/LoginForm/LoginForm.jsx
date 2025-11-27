"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const LoginForm = ({
  // 🎨 Estilos
  bgColor = "bg-light",
  textColor = "text-dark",
  borderColor = "border-dark/20",
  inputBg = "bg-light",
  inputTextColor = "text-dark",
  buttonBg = "bg-primary",
  buttonTextColor = "text-light",
  buttonHoverBg = "hover:bg-secondary",
  rounded = "rounded-custom-20",
  shadow = "shadow-md",

  // 🔠 Tipografía
  titleFont = "font-primary",
  subtitleFont = "font-secondary",
  inputFont = "font-secondary",

  // 📏 Tamaños
  width = "w-full",
  padding = "p-spacing-4",
  gap = "gap-spacing-4",

  // 🏷 Contenido
  title = "Iniciar Sesión",
  subtitle = "Acceso exclusivo a la plataforma CO Diagnostic",

  // 🔒 Lógica (sin backend por ahora)
  onSubmit = null, // futura integración
}) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onSubmit) {
      onSubmit(formData); // Futuro backend
    } else {
      console.log("Login data:", formData); // Hoy
    }
  };

  return (
    <motion.div
      className={`${bgColor} ${textColor} ${rounded} ${shadow} ${padding} ${width}`}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Título */}
      <h2 className={`${titleFont} text-size-4 md:text-size-5 font-bold mb-1 text-center pb-spacing-1`}>
        {title}
      </h2>
      {subtitle && (
        <p
          className={`${subtitleFont} text-size-1 md:text-size-2 text-dark/70 mb-spacing-3 text-center`}
        >
          {subtitle}
        </p>
      )}

      {/* Formulario */}
      <form onSubmit={handleSubmit} className={`flex flex-col ${gap}`}>
        {/* Email */}
        <div className="flex flex-col">
          <label className={`${inputFont} text-size-1 mb-1 pl-spacing-1`}  htmlFor="email">
            Correo electrónico
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className={`
              ${inputBg} ${inputTextColor} ${borderColor}
              border px-spacing-2 py-3 ${rounded} focus:outline-none
              focus:ring-2 focus:ring-primary
            `}
            placeholder="correo@empresa.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Password */}
        <div className="flex flex-col">
          <label
            className={`${inputFont} text-size-1 pl-spacing-1 mb-1`}
            htmlFor="password"
          >
            Contraseña
          </label>
          <input
            type="password"
            id="password"
            name="password"
            className={`
              ${inputBg} ${inputTextColor} ${borderColor}
              border px-4 py-3 ${rounded} focus:outline-none
              focus:ring-2 focus:ring-primary
            `}
            placeholder="•••••••••"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* Botón */}
        <button
          type="submit"
          className={`
            ${buttonBg} ${buttonTextColor} ${buttonHoverBg}
            ${rounded} px-6 py-3 mt-spacing-2 font-semibold
            text-size-2 transition duration-300 shadow-lg
          `}
        >
          Ingresar
        </button>
      </form>
    </motion.div>
  );
};

export default LoginForm;
