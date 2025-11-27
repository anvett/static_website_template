// setup-structure.js
import fs from "fs";
import path from "path";

// ==============================
// 📌 1. Importar configuración del proyecto
// ==============================
import { projectStructure } from "./project-config.js";

// ==============================
// 🧱 2. Plantilla genérica para páginas
// ==============================
const pagesTemplate = (title, description = "") =>
`"use client";

import React from "react";

export default function Page() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold mb-4">${title}</h1>
      <p className="text-lg text-gray-600 text-center max-w-2xl">
        ${description || "Página en construcción. Aquí irá el contenido de " + title + "."}
      </p>
    </main>
  );
}
`;

// ==============================
// 📁 3. Crear carpetas si no existen
// ==============================
function createFolder(folderPath) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log("Carpeta creada: " + folderPath);
  } else {
    console.log("Carpeta existente: " + folderPath);
  }
}

// ==============================
// 📄 4. Crear o sobrescribir archivos .jsx
// ==============================
function createPageFile(filePath, title, description, overwrite = true) {
  const content = pagesTemplate(title, description);

  const folder = path.dirname(filePath);
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
    console.log("Carpeta creada: " + folder);
  }

  if (fs.existsSync(filePath) && !overwrite) {
    console.log("Archivo existente, omitido: " + filePath);
    return;
  }

  fs.writeFileSync(filePath, content);
  console.log("Archivo escrito: " + filePath);
}

// ==============================
// 🚀 5. Ejecutar creación basada en array
// ==============================
console.log("Generando estructura del proyecto desde project-config.js...");

// Crear carpetas
if (projectStructure.folders && Array.isArray(projectStructure.folders)) {
  projectStructure.folders.forEach((folder) => {
    const fullPath = path.join(process.cwd(), folder);
    createFolder(fullPath);
  });
}

// Crear páginas
if (projectStructure.pages && Array.isArray(projectStructure.pages)) {
  projectStructure.pages.forEach((page) => {
    const fullPath = path.join(process.cwd(), page.path);
    createPageFile(fullPath, page.title, page.description, page.overwrite);
  });
}

console.log("Estructura generada correctamente.");
