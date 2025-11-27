"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

const FloatingWhatsapp = ({
  phone = "+593995347284", // Puedes cambiarlo por el número que necesites
  message = "Hola, me interesa más información.",
}) => {
  const encodedMessage = encodeURIComponent(message);
  const whatsappLink = `https://wa.me/${phone}?text=${encodedMessage}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed bottom-6 right-6 z-50"
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Link
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg flex items-center justify-center transition duration-300 ease-in-out"
          aria-label="WhatsApp"
        >
          <FaWhatsapp className="text-2xl sm:text-3xl" />
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default FloatingWhatsapp;
