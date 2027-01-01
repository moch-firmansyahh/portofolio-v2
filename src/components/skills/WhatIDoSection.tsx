"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

/**
 * 1:1 Left Icon Matching Reference (Nudge Folio):
 * Hourglass / spool shape with circular flare and pinched waist.
 */
function LeftIcon({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0.00242398 200C0.000809232 199.834 0 199.667 0 199.5C0 174.111 18.7366 153.097 43.1371 149.533C18.7701 146.188 0 125.286 0 100C0 72.3858 22.3858 50 50 50H50.5C22.7765 50 0.270718 27.6601 0.00242398 0H199.998C199.729 27.6601 177.224 50 149.5 50H150C177.614 50 200 72.3858 200 100C200 125.286 181.23 146.188 156.863 149.533C181.263 153.097 200 174.111 200 199.5C200 199.667 199.999 199.834 199.998 200H0.00242398Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * 1:1 Right Icon Matching Reference (Nudge Folio):
 * 4-blade geometric pinwheel / flower petals meeting at center.
 */
function RightIcon({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 357 357"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.57764e-05 356.35C98.4032 356.35 178.175 276.578 178.175 178.175H4.57764e-05V356.35Z"
        fill="currentColor"
      />
      <path
        d="M178.175 178.175C178.175 79.7716 257.946 3.48693e-06 356.35 7.78827e-06L356.35 178.175L178.175 178.175Z"
        fill="currentColor"
      />
      <path
        d="M178.175 178.175C79.7716 178.175 1.39477e-05 98.4032 3.11531e-05 4.57764e-05L178.175 7.69294e-05L178.175 178.175Z"
        fill="currentColor"
      />
      <path
        d="M356.349 356.35C356.349 257.946 276.578 178.175 178.175 178.175L178.175 356.35L356.349 356.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Color Themes for "satset" instant switching:
 * Exact authentic palette from Nudge Folio (starting with Warm Yellow from user's reference).
 */
const COLOR_THEMES = [
  { bg: "#F5DDA1", icon: "#ECB22E" }, // Warm Yellow (matches reference)
  { bg: "#FABED1", icon: "#E01E5A" }, // Soft Pink
  { bg: "#A1DFC5", icon: "#2EB47D" }, // Mint green
  { bg: "#A4E5F8", icon: "#36C5F0" }, // Soft Cyan
];

export default function WhatIDoSection() {
  const { t, language } = useLanguage();
  const [themeIndex, setThemeIndex] = useState(0);
  const [inView, setInView] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const isId = language === "ID";

  // Synchronized with the 1.5s 180-degree flip animation — paused when off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let timer: ReturnType<typeof setInterval> | null = null;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) {
        if (!timer) {
          timer = setInterval(() => {
            setThemeIndex((prev) => (prev + 1) % COLOR_THEMES.length);
          }, 1500);
        }
      } else if (timer) {
        clearInterval(timer);
        timer = null;
      }
    });

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  const currentTheme = COLOR_THEMES[themeIndex];

  const bioText = t(
    "I'm most energized by projects where I can dig into complex problems, collaborate with smart people, and ship things that genuinely improve someone's day.",
    "Saya paling bersemangat dengan proyek-proyek di mana saya dapat membedah masalah yang kompleks, berkolaborasi dengan orang-orang hebat, dan merilis karya yang benar-benar mempermudah hari seseorang."
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[85vh] flex flex-col items-center justify-center px-4 sm:px-6 py-20 md:py-28 overflow-hidden"
    >
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Top: WHAT Typography */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-0 sm:mb-1"
        >
          <h1 className="font-flux text-[46px] sm:text-[96px] md:text-[120px] lg:text-[150px] font-black text-[#111212] leading-[0.8] tracking-[-0.025em] uppercase select-none text-center">
            {t("WHAT", "YANG")}
          </h1>
        </motion.div>

        {/* Center: "I DO" Banner 100% 1:1 identical with Nudge Folio Services banner */}
        <div
          style={{
            backgroundColor: currentTheme.bg,
            color: currentTheme.icon,
          }}
          className="relative inline-flex items-center justify-center w-fit max-w-[92vw] px-3 sm:px-4 pt-3 sm:pt-4 pb-1 gap-2 sm:gap-6 md:gap-8 lg:gap-10 select-none transition-none shadow-none border-0 rounded-none"
        >
          {/* 4 Corner Square Handles (1:1 with Nudge Folio .framer-1xrkkye, 16px x 16px with 2px border and centered on corners via -inset-2) */}
          <div className="absolute -inset-2 z-20 pointer-events-none">
            <div
              style={{ backgroundColor: currentTheme.bg }}
              className="w-4 h-4 border-2 border-[#111212] absolute top-0 left-0 aspect-square"
            />
            <div
              style={{ backgroundColor: currentTheme.bg }}
              className="w-4 h-4 border-2 border-[#111212] absolute top-0 right-0 aspect-square"
            />
            <div
              style={{ backgroundColor: currentTheme.bg }}
              className="w-4 h-4 border-2 border-[#111212] absolute bottom-0 left-0 aspect-square"
            />
            <div
              style={{ backgroundColor: currentTheme.bg }}
              className="w-4 h-4 border-2 border-[#111212] absolute bottom-0 right-0 aspect-square"
            />
          </div>

          {/* Left Icon (1:1 with Nudge Folio .framer-1lynydy):
              Outer container has padding-bottom 16px for optical baseline centering with 150px text.
              Motion div animates 0->180->360 rotate and 100%->60%->100% height without any affine shear. */}
          <div className="shrink-0 flex items-center justify-center pb-1 sm:pb-3 md:pb-4 relative">
            <div className="w-9 h-9 sm:w-[70px] sm:h-[70px] md:w-[86px] md:h-[86px] lg:w-[100px] lg:h-[100px] aspect-square relative">
              <motion.div
                animate={
                  inView
                    ? {
                        rotate: [0, 180, 360],
                        scale: [1, 0.6, 1, 0.6, 1],
                      }
                    : undefined
                }
                transition={{
                  rotate: { repeat: Infinity, duration: 3, ease: [0.45, 0, 0.55, 1] },
                  scale: { repeat: Infinity, duration: 3, times: [0, 0.25, 0.5, 0.75, 1], ease: [0.45, 0, 0.55, 1] },
                }}
                className="w-full h-full flex items-center justify-center will-change-transform"
              >
                <LeftIcon className="w-full h-full" />
              </motion.div>
            </div>
          </div>

          {/* Letter "I" (1:1 with Nudge Folio .framer-1m6qpaw) */}
          <div className="shrink-0 flex items-center justify-center">
            <span
              className={`font-flux ${
                isId
                  ? "text-[34px] sm:text-[66px] md:text-[84px] lg:text-[106px]"
                  : "text-[46px] sm:text-[96px] md:text-[120px] lg:text-[150px]"
              } font-black text-[#111212] leading-[0.8] tracking-[-0.025em] uppercase select-none text-center`}
            >
              {t("i", "saya")}
            </span>
          </div>

          {/* Word "DO" (1:1 with Nudge Folio .framer-41cv83) */}
          <div className="shrink-0 flex items-center justify-center">
            <span
              className={`font-flux ${
                isId
                  ? "text-[34px] sm:text-[66px] md:text-[84px] lg:text-[106px]"
                  : "text-[46px] sm:text-[96px] md:text-[120px] lg:text-[150px]"
              } font-black text-[#111212] leading-[0.8] tracking-[-0.025em] uppercase select-none text-center`}
            >
              {t("do", "buat")}
            </span>
          </div>

          {/* Right Icon (1:1 with Nudge Folio .framer-rc3cpf):
              Counter-clockwise rotation 0 -> -180 -> -360 and matching 100%->60%->100% height dip */}
          <div className="shrink-0 flex items-center justify-center pb-1 sm:pb-3 md:pb-4 relative">
            <div className="w-9 h-9 sm:w-[70px] sm:h-[70px] md:w-[86px] md:h-[86px] lg:w-[100px] lg:h-[100px] aspect-square relative">
              <motion.div
                animate={
                  inView
                    ? {
                        rotate: [0, -180, -360],
                        scale: [1, 0.6, 1, 0.6, 1],
                      }
                    : undefined
                }
                transition={{
                  rotate: { repeat: Infinity, duration: 3, ease: [0.45, 0, 0.55, 1] },
                  scale: { repeat: Infinity, duration: 3, times: [0, 0.25, 0.5, 0.75, 1], ease: [0.45, 0, 0.55, 1] },
                }}
                className="w-full h-full flex items-center justify-center will-change-transform"
              >
                <RightIcon className="w-full h-full" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Description Bio */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 sm:mt-10 max-w-xl text-sm sm:text-base md:text-lg text-neutral-800 font-medium leading-relaxed text-center px-4"
        >
          {bioText}
        </motion.p>

        {/* Action Button: CONTACT ME */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 sm:mt-10"
        >
          <Link
            href="/contact"
            className="group relative inline-flex items-center bg-[#171717] hover:bg-black text-white pl-1.5 pr-5 py-1.5 rounded-none border border-black shadow-[3px_3px_0px_#000] hover:shadow-[1px_1px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150"
          >
            {/* Cyan badge with moving arrows */}
            <div className="w-8 h-8 bg-[#38BDF8] flex items-center justify-center mr-3 shrink-0 overflow-hidden">
              <motion.svg
                animate={{ x: [-2, 3, -2] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.2,
                  ease: "easeInOut",
                }}
                viewBox="0 0 24 24"
                className="w-4 h-4 text-black"
                fill="currentColor"
              >
                <path d="M 4 12 L 10 6 L 12 8 L 8 12 L 12 16 L 10 18 Z" />
                <path d="M 12 12 L 18 6 L 20 8 L 16 12 L 20 16 L 18 18 Z" />
              </motion.svg>
            </div>
            <span className="font-extrabold text-xs sm:text-sm tracking-wider uppercase">
              {t("CONTACT ME", "HUBUNGI SAYA")}
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
