"use client";
import React from "react";
import { motion } from "framer-motion";
const fadeIn = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};


export default function Page() {
  return (
    <main className="w-full flex flex-col  ">
     <motion.div
        className="w-full"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-center mb-4">Página Principal Empresa</h1>
          </div>
          </motion.div>
   
    </main>
  );
}
