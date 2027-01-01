"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const RULER_TICKS = Array.from({ length: 350 }, (_, i) => -500 + i * 10);
const MARQUEE_W = 380;
const MARQUEE_H = 320;

export default function HeroSection() {
  const [currentTime, setCurrentTime] = useState("");
  const { language, t } = useLanguage();

  const heroContainerRef = useRef<HTMLDivElement>(null);
  const cyanBoxRef = useRef<HTMLDivElement>(null);
  const rulerTrackRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const lastPosRef = useRef({ x: -500, y: -500 });

  const [isHoveringCyanBorder, setIsHoveringCyanBorder] = useState(false);

  // Live Digital Clock — only ticks while HeroSection is visible on screen
  useEffect(() => {
    const container = heroContainerRef.current;
    if (!container) return;

    const locale = language === "ID" ? "id-ID" : "en-US";
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString(locale, {
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
          hour12: language !== "ID",
        })
      );
    };

    let interval: ReturnType<typeof setInterval> | null = null;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        updateTime();
        if (!interval) interval = setInterval(updateTime, 1000);
      } else if (interval) {
        clearInterval(interval);
        interval = null;
      }
    });

    observer.observe(container);

    return () => {
      observer.disconnect();
      if (interval) clearInterval(interval);
    };
  }, [language]);

  // Sync marquee coordinates directly on mount when hovered
  useEffect(() => {
    if (!isHoveringCyanBorder || !marqueeRef.current) return;
    marqueeRef.current.style.left = `${lastPosRef.current.x - MARQUEE_W / 2}px`;
    marqueeRef.current.style.top = `${lastPosRef.current.y - MARQUEE_H / 2}px`;
  }, [isHoveringCyanBorder]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroContainerRef.current) return;
    const rect = heroContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    lastPosRef.current.x = x;
    lastPosRef.current.y = y;

    if (rulerTrackRef.current) {
      rulerTrackRef.current.style.transform = `translate3d(${(x - 600) * 0.15}px, 0, 0)`;
    }
    if (marqueeRef.current) {
      marqueeRef.current.style.left = `${x - MARQUEE_W / 2}px`;
      marqueeRef.current.style.top = `${y - MARQUEE_H / 2}px`;
    }
  };

  return (
    <section
      ref={heroContainerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setIsHoveringCyanBorder(false);
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("toggle-global-cursor", { detail: { hide: false } }));
        }
      }}
      className="relative w-full min-h-[88vh] lg:min-h-[96vh] flex flex-col items-center justify-between pb-14 sm:pb-20 overflow-hidden bg-transparent select-none"
    >
      {/* 1. Measurement Ruler Tape */}
      <div className="w-full h-11 sm:h-12 border-b border-neutral-300 bg-white overflow-hidden relative select-none shrink-0 z-20 pointer-events-none">
        <div
          ref={rulerTrackRef}
          className="relative w-full h-full will-change-transform"
          style={{
            transform: "translate3d(0px, 0, 0)",
            transition: "transform 0.08s ease-out",
          }}
        >
          {RULER_TICKS.map((val) => {
            const isMajor = val % 100 === 0;
            const isMedium = val % 50 === 0 && !isMajor;
            return (
              <div
                key={val}
                className="absolute top-0 flex flex-col items-center pointer-events-none"
                style={{ left: `${val}px` }}
              >
                <div
                  className={`w-[1px] ${
                    isMajor
                      ? "h-3.5 sm:h-4 bg-neutral-400"
                      : isMedium
                      ? "h-2 sm:h-2.5 bg-neutral-300"
                      : "h-1 sm:h-1.5 bg-neutral-200"
                  }`}
                />
                {isMajor && val >= 0 && (
                  <span className="font-mono text-[9px] sm:text-[10px] font-bold text-neutral-500 mt-0.5 -translate-x-1/2 select-none tracking-tight">
                    {val}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Top Centered Live Digital Clock */}
      <div className="relative z-10 font-mono text-xs sm:text-[13px] font-bold text-[#0066CC] tracking-[0.25em] uppercase mt-6 mb-4 sm:mb-8 text-center mx-auto">
        {currentTime || "12:00:00 AM"}
      </div>

      {/* 3. Main Centerpiece: Cyan Selection Box */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full px-4 mx-auto my-auto pt-4 sm:pt-14 md:pt-16 pb-2">
        {/* Mobile (< sm): Handwritten label above clean non-overlapping sticky row */}
        <div className="flex sm:hidden flex-col items-center mb-3">
          <span
            style={{ fontFamily: "var(--font-caveat), cursive" }}
            className="text-3xl text-neutral-900 font-normal tracking-[-0.03em] leading-none whitespace-nowrap"
          >
            {t("my name is", "nama saya")}
          </span>
          <svg
            className="w-16 h-2.5 text-neutral-900 mt-0.5"
            viewBox="0 0 80 10"
            fill="none"
          >
            <path d="M 2 2 C 20 1 55 2 78 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M 6 7 C 25 6 60 7 74 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>

        {/* Mobile (< sm): Stacked/wrapped sticky notes (zero collision) */}
        <div className="flex sm:hidden flex-wrap items-center justify-center gap-2 mb-3 z-20">
          <span className="bg-[#A7F3D0] text-neutral-900 border border-black/15 px-3 py-1 rounded-xs font-sans text-[11px] font-bold whitespace-nowrap -rotate-1">
            {t("Currently at Telkom University", "Mahasiswa di Telkom University")}
          </span>
          <span className="bg-[#FED7AA] text-neutral-900 border border-black/15 px-3 py-1 rounded-xs font-sans text-[11px] font-bold whitespace-nowrap rotate-1">
            {t("Frontend & Security Enthusiast", "Frontend & Cyber Security")}
          </span>
        </div>

        {/* The Cyan Selection Bounding Box */}
        <div
          ref={cyanBoxRef}
          data-hide-global-cursor="true"
          onMouseEnter={() => {
            setIsHoveringCyanBorder(true);
            if (typeof window !== "undefined") {
              window.dispatchEvent(new CustomEvent("toggle-global-cursor", { detail: { hide: true } }));
            }
          }}
          onMouseLeave={() => {
            setIsHoveringCyanBorder(false);
            if (typeof window !== "undefined") {
              window.dispatchEvent(new CustomEvent("toggle-global-cursor", { detail: { hide: false } }));
            }
          }}
          className="relative border-2 border-[#00C2FF] py-5 sm:py-8 md:py-10 px-4 sm:px-10 md:px-14 bg-white/30 backdrop-blur-[1px] shadow-xs w-full max-w-[750px] mx-auto flex items-center justify-center cursor-none"
        >
          {/* Desktop/Tablet (sm+): Left Tilted Sticky Note */}
          <div className="hidden sm:block absolute -top-6 left-4 md:left-6 transform -rotate-6 z-30 select-none cursor-default">
            <div className="bg-[#A7F3D0] text-neutral-900 border border-black/20 shadow-[3px_3px_0px_rgba(0,0,0,0.12)] px-4 md:px-5 py-1.5 md:py-2 rounded-xs font-sans text-xs md:text-base font-bold whitespace-nowrap">
              {t("Currently at Telkom University", "Mahasiswa di Telkom University")}
            </div>
          </div>

          {/* Desktop/Tablet (sm+): Center Handwritten "my name is" */}
          <div className="hidden sm:flex absolute -top-17 md:-top-19 left-1/2 -translate-x-1/2 flex-col items-center z-25 select-none pointer-events-none">
            <span
              style={{ fontFamily: "var(--font-caveat), cursive" }}
              className="text-4xl md:text-[42px] text-neutral-900 font-normal tracking-[-0.03em] leading-[1.2] whitespace-nowrap"
            >
              {t("my name is", "nama saya")}
            </span>
            <svg
              className="w-20 h-2.5 text-neutral-900 -mt-0.5"
              viewBox="0 0 80 10"
              fill="none"
            >
              <path d="M 2 2 C 20 1 55 2 78 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M 6 7 C 25 6 60 7 74 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>

          {/* Desktop/Tablet (sm+): Right Tilted Sticky Note */}
          <div className="hidden sm:block absolute -top-6 right-4 md:right-6 transform rotate-4 z-30 select-none cursor-default">
            <div className="bg-[#FED7AA] text-neutral-900 border border-black/20 shadow-[3px_3px_0px_rgba(0,0,0,0.12)] px-4 md:px-5 py-1.5 md:py-2 rounded-xs font-sans text-xs md:text-base font-bold whitespace-nowrap">
              {t("Frontend & Security Enthusiast", "Frontend & Cyber Security")}
            </div>
          </div>

          {/* 8 Bounding Resize Handles */}
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#00C2FF] border border-black absolute -top-1.5 -left-1.5 z-20" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#00C2FF] border border-black absolute -top-1.5 left-1/2 -translate-x-1/2 z-20" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#00C2FF] border border-black absolute -top-1.5 -right-1.5 z-20" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#00C2FF] border border-black absolute top-1/2 -left-1.5 -translate-y-1/2 z-20" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#00C2FF] border border-black absolute top-1/2 -right-1.5 -translate-y-1/2 z-20" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#00C2FF] border border-black absolute -bottom-1.5 -left-1.5 z-20" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#00C2FF] border border-black absolute -bottom-1.5 left-1/2 -translate-x-1/2 z-20" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#00C2FF] border border-black absolute -bottom-1.5 -right-1.5 z-20" />

          {/* Fluid Centered Display Name */}
          <div className="w-full flex items-center justify-center text-black m-0 p-0">
            <h1 className="font-flux text-[clamp(26px,8vw,84px)] leading-[0.9] sm:leading-[0.88] tracking-[-0.03em] uppercase text-neutral-900 text-center select-none whitespace-nowrap">
              MOCH FIRMANSYAH
            </h1>
          </div>
        </div>

        {/* Status Line */}
        <div className="mt-5 flex items-center justify-center select-none mx-auto text-center">
          <span className="font-mono text-[10px] sm:text-xs font-bold text-neutral-800 tracking-[0.16em] sm:tracking-[0.2em] uppercase">
            {t("AVAILABLE FOR THOUGHTFUL PROJECTS", "TERSEDIA UNTUK PROYEK DIGITAL")}
          </span>
        </div>
      </div>

      {/* 4. Floating Callout Badges & Headline */}
      <div className="relative z-10 w-full max-w-6xl px-4 flex flex-col items-center mt-8 sm:mt-16 md:mt-24 mx-auto">
        {/* Mobile/Tablet (< md): Clean non-overlapping row */}
        <div className="flex md:hidden flex-wrap items-center justify-center gap-2.5 mb-5">
          <div className="bg-[#F3A935] border-2 border-black rounded-full px-3.5 py-1 shadow-[2px_2px_0px_#000]">
            <span className="font-mono font-black text-[10px] sm:text-[11px] text-black tracking-[0.08em] uppercase whitespace-nowrap">
              {t("FULL STACK DEVELOPER", "FULL STACK DEVELOPER")}
            </span>
          </div>
          <div className="bg-[#F43F5E] border-2 border-black rounded-full px-3.5 py-1 shadow-[2px_2px_0px_#000]">
            <span className="font-mono font-black text-[10px] sm:text-[11px] text-white tracking-[0.08em] uppercase whitespace-nowrap">
              BDG, ID
            </span>
          </div>
        </div>

        {/* Desktop (md+): Left floating Yellow badge */}
        <motion.div
          animate={{ y: [-4, 4, -4], x: [-3, 3, -3], rotate: [-8, -4, -8] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="hidden md:block absolute left-2 lg:-left-10 xl:-left-16 top-0 z-20 select-none cursor-default"
        >
          <div className="relative select-none">
            <div className="flex items-center bg-[#F3A935] border-[2.5px] border-black rounded-l-full rounded-r-lg px-5 lg:px-6 py-2.5 shadow-[3px_3px_0px_#000]">
              <span className="font-mono font-black text-[12px] lg:text-[13px] text-black tracking-[0.12em] uppercase whitespace-nowrap">
                {t("FULL STACK DEVELOPER", "FULL STACK DEVELOPER")}
              </span>
            </div>
            <svg viewBox="0 0 20 20" className="absolute -top-5 -right-6 -scale-x-100 w-7 h-7" fill="none">
              <path d="M 2 1 L 18 7.5 L 10 10.5 L 7.5 18 Z" fill="#F3A935" stroke="#000" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
          </div>
        </motion.div>

        {/* Desktop (md+): Right floating Pink badge */}
        <motion.div
          animate={{ y: [4, -4, 4], x: [3, -3, 3], rotate: [4, 8, 4] }}
          transition={{ repeat: Infinity, duration: 5.4, ease: "easeInOut" }}
          className="hidden md:block absolute right-2 lg:right-4 top-0 z-20 select-none cursor-default"
        >
          <div className="relative select-none">
            <svg viewBox="0 0 20 20" className="absolute -top-5 -left-6 w-7 h-7" fill="none">
              <path d="M 2 1 L 18 7.5 L 10 10.5 L 7.5 18 Z" fill="#F43F5E" stroke="#000" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
            <div className="flex items-center bg-[#F43F5E] border-[2.5px] border-black rounded-r-full rounded-l-lg px-5 lg:px-6 py-2.5 shadow-[3px_3px_0px_#000]">
              <span className="font-mono font-black text-[12px] lg:text-[13px] text-white tracking-[0.12em] uppercase whitespace-nowrap">
                BDG, ID
              </span>
            </div>
          </div>
        </motion.div>

        {/* Centered Headline */}
        <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-neutral-900 tracking-[-0.03em] flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap text-center max-w-2xl leading-snug mx-auto">
          <span>{t("I build", "Saya membangun")}</span>
          <span className="inline-flex items-center justify-center text-[#00C2FF] mx-0.5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="w-4 h-4 sm:w-5 sm:h-5">
              <circle cx="12" cy="12" r="10" stroke="#00C2FF" strokeWidth="2.5" />
              <circle cx="12" cy="12" r="4.5" stroke="#00C2FF" strokeWidth="2.5" />
            </svg>
          </span>
          <span>{t("modern web apps & scalable systems", "aplikasi web modern & sistem yang skalabel")}</span>
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            className="inline-block origin-center text-lg sm:text-xl md:text-2xl select-none"
          >
            🌸
          </motion.span>
          <span>.</span>
        </h2>

        {/* Call to Action Button */}
        <Link
          href="/contact"
          className="mt-6 inline-flex items-center bg-black border-2 border-black shadow-[4px_4px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer group select-none"
        >
          <span className="bg-[#00C2FF] text-black font-black px-3.5 py-2.5 flex items-center justify-center text-sm border-r-2 border-black font-mono">
            &gt;&gt;
          </span>
          <span className="px-5 sm:px-6 py-2.5 font-black text-xs sm:text-sm tracking-wider text-white uppercase">
            {t("CONTACT ME", "HUBUNGI SAYA")}
          </span>
        </Link>
      </div>

      {/* 5. Interactive Black Marquee Highlight */}
      <AnimatePresence>
        {isHoveringCyanBorder && (
          <motion.div
            ref={marqueeRef}
            key="black-marquee-highlight"
            data-hide-global-cursor="true"
            initial={{ scale: 0.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.15, opacity: 0 }}
            transition={{ type: "spring", stiffness: 340, damping: 24, mass: 0.6 }}
            style={{
              position: "absolute",
              left: "-500px",
              top: "-500px",
              width: `${MARQUEE_W}px`,
              height: `${MARQUEE_H}px`,
              backgroundColor: "#FFFFFF",
              mixBlendMode: "difference",
              pointerEvents: "none",
              zIndex: 35,
              transformOrigin: "center center",
              cursor: "none",
            }}
            className="cursor-none"
          >
            <div className="w-2.5 h-2.5 bg-black absolute -top-1 -left-1" />
            <div className="w-2.5 h-2.5 bg-black absolute -top-1 -right-1" />
            <div className="w-2.5 h-2.5 bg-black absolute -bottom-1 -left-1" />
            <div className="w-2.5 h-2.5 bg-black absolute -bottom-1 -right-1" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
