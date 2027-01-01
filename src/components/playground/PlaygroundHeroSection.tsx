"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function PlaygroundHeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative w-full pt-12 pb-8 sm:pt-16 sm:pb-10 font-sans">
      <div className="w-full max-w-5xl mx-auto px-6 sm:px-10">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ fontFamily: "var(--font-caveat), cursive" }}
            className="block text-2xl sm:text-3xl text-neutral-800 font-semibold tracking-wide mb-2"
          >
            {t("mini interactive experiments", "eksperimen interaktif mini")}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-flux text-[clamp(2.4rem,10.5vw,7rem)] font-black text-[#111212] leading-[0.82] tracking-[-0.03em] uppercase select-none text-left"
          >
            PLAYGROUND
          </motion.h1>
        </div>
      </div>
    </section>
  );
}
