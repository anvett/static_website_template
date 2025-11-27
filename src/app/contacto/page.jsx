"use client";

import React from "react";
import { motion } from "framer-motion";




const fadeIn = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const ContactoPage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 space-y-16">
      <motion.div
        className="w-full"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-center mb-4">Contáctanos</h1>
          </div>
          </motion.div>
    </main>
  );
};

export default ContactoPage;
