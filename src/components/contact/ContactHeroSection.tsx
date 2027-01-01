"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Copy, Check } from "lucide-react";

interface ContactHeroProps {
  userEmail?: string;
}

export default function ContactHeroSection({
  userEmail = PERSONAL_INFO.email,
}: ContactHeroProps) {
  const { t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  const email = userEmail;

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setCurrentTime(timeStr);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => {
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 2000);
        })
        .catch(() => {});
    }
  };

  return (
    <section className="relative w-full pt-12 pb-6 sm:pt-16 sm:pb-8 font-sans">
      <div className="w-full max-w-5xl mx-auto px-6 sm:px-10">
        {/* Handwritten Accent */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ fontFamily: "var(--font-caveat), cursive" }}
          className="block text-2xl sm:text-3xl text-neutral-800 font-semibold tracking-wide mb-2"
        >
          {t("let's build something thoughtful together", "mari ciptakan karya bermanfaat bersama")}
        </motion.span>

        {/* Left-aligned Display Title matching Projects & Certificates */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="font-flux text-[clamp(2.75rem,11.5vw,7rem)] font-black text-[#111212] leading-[0.82] tracking-[-0.03em] uppercase select-none text-left"
        >
          {t("CONTACT", "KONTAK")}
        </motion.h1>

        {/* Clean Status & Quick Email Row matching Home HeroSection */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4 select-none"
        >
          <span className="inline-flex items-center font-mono text-xs font-semibold text-neutral-800 tracking-wider uppercase">
            <span>BANDUNG, ID · {currentTime || "WIB (UTC+7)"}</span>
          </span>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FBE5A2] hover:bg-[#F5DDA1] text-[#111212] font-mono text-xs font-semibold transition-colors cursor-pointer"
            title={t("Click to copy email", "Klik untuk salin email")}
          >
            {copiedEmail ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#0D4834]" />
                <span>{t("Copied to clipboard!", "Tersalin!")}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-neutral-700" />
                <span>{email}</span>
              </>
            )}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
