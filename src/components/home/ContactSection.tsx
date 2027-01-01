"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { PERSONAL_INFO as DEFAULT_INFO } from "@/data/portfolioData";
import type { PersonalInfo } from "@/types/profile";
import { useLanguage } from "@/context/LanguageContext";

/**
 * 1:1 Animated Contact Badge Matching User Reference:
 * - Square box with solid black border & magenta (#E11D5A) background.
 * - Center black diamond (#111111) that spins on hover ("yang hitam tengahnya berputar ketika cursor mengarah ke contact").
 * - Yellow chevrons (#EDB22E) continuously moving to the right ("yang kuningnya gerak ke kanan, tanpa berhenti").
 */
function HazardBadge({ isHovered = false }: { isHovered?: boolean }) {
  return (
    <div className="relative w-8 h-8 sm:w-11 sm:h-11 md:w-13 md:h-13 bg-[#E11D5A] border-2 border-black flex items-center justify-center shrink-0 overflow-hidden">
      {/* Background Wajik Hitam yang berputar pelan saat di-hover */}
      <motion.div
        className="absolute bg-[#171717]"
        style={{ width: "72%", height: "72%" }} // Ukuran 72% agar sudutnya pas menempel di tepi kotak
        initial={{ rotate: 45 }}
        animate={
          isHovered
            ? { rotate: [45, 405] }
            : { rotate: 45 }
        }
        transition={
          isHovered
            ? { repeat: Infinity, duration: 4.5, ease: "linear" }
            : { duration: 0.5, ease: "easeOut" }
        }
      />

      {/* Panah Kuning yang selalu maju (gerak ke kanan tanpa berhenti) & tidak ikut berputar */}
      <div className="relative z-10 w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 overflow-hidden flex items-center pointer-events-none">
        <motion.div
          className="flex shrink-0"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            repeat: Infinity,
            duration: 1,
            ease: "linear",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 shrink-0 text-[#EDB22E]"
            fill="currentColor"
          >
            <path d="M 0 12 L 8 4 L 11 7 L 6 12 L 11 17 L 8 20 Z" />
            <path d="M 12 12 L 20 4 L 23 7 L 18 12 L 23 17 L 20 20 Z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 shrink-0 text-[#EDB22E]"
            fill="currentColor"
          >
            <path d="M 0 12 L 8 4 L 11 7 L 6 12 L 11 17 L 8 20 Z" />
            <path d="M 12 12 L 20 4 L 23 7 L 18 12 L 23 17 L 20 20 Z" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}

interface ContactSectionProps {
  initialProfile?: PersonalInfo;
}

export default function ContactSection({ initialProfile }: ContactSectionProps) {
  const { t } = useLanguage();
  const profile = initialProfile || DEFAULT_INFO;
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  // Nilai pergerakan (Parallax) tombol
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 20 });
  const springY = useSpring(y, { stiffness: 150, damping: 20 });

  // Interaksi parallax tombol hanya aktif saat section terlihat di viewport
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let listening = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;

      const isOver =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (isOver) {
        x.set(deltaX * 0.12);
        y.set(deltaY * 0.12);
      } else {
        x.set(deltaX * 0.015);
        y.set(deltaY * 0.015);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !listening) {
        listening = true;
        window.addEventListener("mousemove", handleMouseMove, { passive: true });
      } else if (!entry.isIntersecting && listening) {
        listening = false;
        window.removeEventListener("mousemove", handleMouseMove);
      }
    });

    observer.observe(section);

    return () => {
      observer.disconnect();
      if (listening) window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [x, y]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full bg-transparent py-10 md:py-24 lg:py-32 select-none overflow-hidden"
    >
      {/* Compact Mobile Contact CTA (< md) */}
      <div className="md:hidden px-5">
        <div className="bg-[#FBE5A2] p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 shrink-0 rounded-full bg-[#111212] text-white flex items-center justify-center font-bold text-sm">
              F
            </div>
            <div>
              <h3 className="font-bold text-[#111212] text-base leading-tight">
                {profile.shortName || "Firman"}
              </h3>
              <p className="font-mono text-[11px] text-neutral-700">
                Bandung, Indonesia
              </p>
            </div>
          </div>

          <p className="text-sm text-neutral-900 leading-relaxed">
            {t(
              "Open to internships, freelance web projects, and tech collaborations.",
              "Terbuka untuk magang, proyek freelance web, dan kolaborasi teknologi."
            )}
          </p>

          <Link
            href="/contact"
            className="inline-flex items-stretch bg-[#111212] border-2 border-[#111212] shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all select-none"
          >
            <span className="bg-[#00C2FF] text-[#111212] font-black px-3 py-2.5 flex items-center justify-center text-xs border-r-2 border-[#111212] font-mono">
              &gt;&gt;
            </span>
            <span className="px-5 py-2.5 font-black text-xs tracking-wider text-white uppercase flex items-center">
              {t("CONTACT ME", "HUBUNGI SAYA")}
            </span>
          </Link>
        </div>
      </div>

      {/* Desktop Graphic Wave Banner (md+, 100% preserved) */}
      <div className="hidden md:block relative z-10 w-full mx-auto max-w-[1400px] px-6 md:px-8">
        {/* ── 1:1 Contact Banner Graphic Card Sesuai Screenshot Referensi ── */}
        <div className="relative w-full overflow-hidden rounded-[26px] sm:rounded-[36px] md:rounded-[44px] border-2 sm:border-[2.5px] border-black/90 shadow-[0_16px_50px_rgba(0,0,0,0.14)] min-h-[420px] sm:min-h-[520px] md:min-h-[580px] lg:min-h-[640px] flex flex-col justify-between gap-8 p-5 sm:p-0 sm:flex-row sm:items-center sm:justify-center">
          {/* Dynamic 1:1 Yellow & Chocolate Brown Diagonal Organic Pattern */}
          <div className="absolute inset-0 w-full h-full">
            <svg
              viewBox="0 0 1440 720"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              {/* Base warm mustard gold background */}
              <rect width="1440" height="720" fill="#E5A823" />

              {/* 1. Top-Left & Bottom-Left Brown Claw Swoop */}
              <path
                d="M 0 0
                   L 260 0
                   C 230 140 140 220 0 250
                   Z"
                fill="#3F2723"
              />
              <path
                d="M 0 380
                   C 140 370 300 480 430 330
                   C 480 270 540 230 580 210
                   C 480 340 370 540 380 720
                   L 0 720
                   Z"
                fill="#3F2723"
              />

              {/* 2. Center-Bottom to Top-Right Blade Swoop */}
              <path
                d="M 670 660
                   C 760 520 860 300 950 0
                   L 1000 0
                   C 940 320 810 570 760 720
                   L 670 720
                   Z"
                fill="#3F2723"
              />

              {/* 3. Right Side Diagonal Swath */}
              <path
                d="M 1060 720
                   C 1140 560 1260 320 1370 0
                   L 1440 0
                   L 1440 720
                   Z"
                fill="#3F2723"
              />
            </svg>
          </div>

          {/* ── Top-Left Floating Profile Card (1:1 Reference, stacked cleanly on mobile) ── */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative sm:absolute sm:top-6 sm:left-6 md:top-8 md:left-8 z-20 w-full sm:w-auto sm:max-w-[285px] md:max-w-[310px] rounded-2xl bg-white/95 p-3.5 sm:p-4 backdrop-blur-md border border-black/15 shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
          >
            <div className="flex items-start gap-3">
              {/* Profile Avatar */}
              <div className="relative h-9 w-9 sm:h-10 sm:w-10 shrink-0 overflow-hidden rounded-full border border-black/20 bg-neutral-900 flex items-center justify-center text-white font-bold text-sm">
                <span>F</span>
              </div>

              {/* Profile Details */}
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-neutral-900 text-xs sm:text-sm">
                  {profile.shortName || "Firman"}
                </h4>
                <p className="mt-0.5 text-[10px] sm:text-[11px] leading-snug text-neutral-600">
                  {t(
                    "Telkom University student & Full Stack Developer. Open to internships, freelance projects, and tech collaborations.",
                    "Mahasiswa Informatika Telkom University & Full Stack Developer. Terbuka untuk magang, proyek freelance, dan kolaborasi teknologi.",
                  )}
                </p>

                {/* Status Badge ⚡ 1 */}
                <div className="mt-2.5 inline-flex items-center gap-1 rounded bg-[#38C6F4] px-2 py-0.5 font-mono text-[9.5px] sm:text-[10.5px] font-black text-neutral-900 border border-black/20 shadow-xs">
                  <span>⚡</span>
                  <span>1</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Center Cyan "CONTACT" Button Plaque dengan Interaksi Hover & Parallax ── */}
          <div className="relative z-10 flex items-center justify-center py-6 sm:p-4 w-full sm:w-auto">
            <Link
              href="/contact"
              aria-label={t("Go to Contact page", "Ke halaman Kontak")}
              className="block max-w-full focus:outline-none"
            >
              <motion.div
                ref={buttonRef}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{ x: springX, y: springY }}
                animate={{
                  backgroundColor: isHovered ? "#171717" : "#38C6F4",
                  borderColor: isHovered ? "#FFFFFF" : "#000000",
                  color: isHovered ? "#38C6F4" : "#171717",
                  scale: isHovered ? 1.05 : 1,
                }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                className="relative flex items-center justify-between max-w-full gap-2.5 sm:gap-6 md:gap-8 border-[2.5px] sm:border-[3px] px-3 sm:px-6 md:px-8 py-3 sm:py-5 md:py-6 shadow-[4px_4px_0px_#000] sm:shadow-[6px_6px_0px_#000] group cursor-pointer"
              >
                {/* 4 Corner Square Handles (muncul hanya saat di-hover) */}
                <AnimatePresence>
                  {isHovered && (
                    <>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-[#171717] border-[1.5px] border-white z-20"
                      />
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-[#171717] border-[1.5px] border-white z-20"
                      />
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-[#171717] border-[1.5px] border-white z-20"
                      />
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-[#171717] border-[1.5px] border-white z-20"
                      />
                    </>
                  )}
                </AnimatePresence>

                {/* Left Animated Badge */}
                <HazardBadge isHovered={isHovered} />

                {/* Center Typography "CONTACT" / "KONTAK" */}
                <span className="font-flux text-3xl sm:text-5xl md:text-6xl leading-none tracking-[-0.02em] uppercase select-none transition-colors duration-200">
                  {t("CONTACT", "KONTAK")}
                </span>

                {/* Right Animated Badge */}
                <HazardBadge isHovered={isHovered} />
              </motion.div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
