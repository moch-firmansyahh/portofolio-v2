"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useSpring, useMotionValue, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

// 1:1 Perfectly Symmetrical 4-Lobed Clover with 4 Sharp V-Notches (Matching Reference Screenshot)
const BLOB_PATH = `
  M 250 74
  C 290 35, 396 -25, 458.5 41.5
  C 525 104, 465 210, 426 250
  C 465 290, 525 396, 458.5 458.5
  C 396 525, 290 465, 250 426
  C 210 465, 104 525, 41.5 458.5
  C -25 396, 35 290, 74 250
  C 35 210, -25 104, 41.5 41.5
  C 104 -25, 210 35, 250 74
  Z
`;

const MARQUEE_W = 340;
const MARQUEE_H = 290;

export default function LetsTalkSection() {
  const { t } = useLanguage();
  const charRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const lastPosRef = useRef({ x: -500, y: -500 });
  const [isHovered, setIsHovered] = useState(false);

  // Mouse coordinate springs for responsive eye movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 14, stiffness: 120 };
  const eyeX = useSpring(mouseX, springConfig);
  const eyeY = useSpring(mouseY, springConfig);

  const [isBlinking, setIsBlinking] = useState(false);
  const lastMouseMoveRef = useRef<number>(0);

  // Sync marquee coordinates directly when hover marquee mounts
  useEffect(() => {
    if (!isHovered || !marqueeRef.current) return;
    marqueeRef.current.style.left = `${lastPosRef.current.x - MARQUEE_W / 2}px`;
    marqueeRef.current.style.top = `${Math.max(12, lastPosRef.current.y - MARQUEE_H / 2)}px`;
  }, [isHovered]);

  // Direct DOM mouse tracking (0 React re-render)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    lastPosRef.current.x = x;
    lastPosRef.current.y = y;

    if (marqueeRef.current) {
      marqueeRef.current.style.left = `${x - MARQUEE_W / 2}px`;
      marqueeRef.current.style.top = `${Math.max(12, y - MARQUEE_H / 2)}px`;
    }
  };

  // Eye pupil tracking & idle animations — only active while section is in viewport
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    lastMouseMoveRef.current = Date.now();
    let active = false;
    let blinkTimeout: ReturnType<typeof setTimeout> | null = null;
    let idleGazeInterval: ReturnType<typeof setInterval> | null = null;
    let blinkInterval: ReturnType<typeof setInterval> | null = null;

    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!active || !charRef.current) return;
      lastMouseMoveRef.current = Date.now();
      const rect = charRef.current.getBoundingClientRect();

      const eyeCenterOriginX = rect.left + rect.width * (322 / 500);
      const eyeCenterOriginY = rect.top + rect.height * (159 / 500);
      const deltaX = e.clientX - eyeCenterOriginX;
      const deltaY = e.clientY - eyeCenterOriginY;
      const angle = Math.atan2(deltaY, deltaX);
      const distance = Math.min(Math.hypot(deltaX, deltaY) / 28, 14);

      mouseX.set(Math.cos(angle) * distance);
      mouseY.set(Math.sin(angle) * distance);
    };

    const start = () => {
      if (active) return;
      active = true;
      window.addEventListener("mousemove", handleWindowMouseMove, { passive: true });

      idleGazeInterval = setInterval(() => {
        const now = Date.now();
        if (now - lastMouseMoveRef.current > 2200) {
          const gazeTargets = [
            { x: 10, y: 1 },
            { x: 8, y: -4 },
            { x: 2, y: -7 },
            { x: 0, y: 0 },
            { x: 9, y: 4 },
            { x: -5, y: 3 },
          ];
          const randomTarget = gazeTargets[Math.floor(Math.random() * gazeTargets.length)];
          mouseX.set(randomTarget.x);
          mouseY.set(randomTarget.y);
        }
      }, 2800);

      blinkInterval = setInterval(() => {
        setIsBlinking(true);
        if (blinkTimeout) clearTimeout(blinkTimeout);
        blinkTimeout = setTimeout(() => {
          setIsBlinking(false);
          blinkTimeout = null;
        }, 150);
      }, 3800);
    };

    const stop = () => {
      if (!active) return;
      active = false;
      window.removeEventListener("mousemove", handleWindowMouseMove);
      if (idleGazeInterval) {
        clearInterval(idleGazeInterval);
        idleGazeInterval = null;
      }
      if (blinkInterval) {
        clearInterval(blinkInterval);
        blinkInterval = null;
      }
      if (blinkTimeout) {
        clearTimeout(blinkTimeout);
        blinkTimeout = null;
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else stop();
    });

    observer.observe(section);

    return () => {
      observer.disconnect();
      stop();
    };
  }, [mouseX, mouseY]);

  return (
    <section
      ref={sectionRef}
      id="lets-talk"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setIsHovered(false);
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("toggle-global-cursor", { detail: { hide: false } }));
        }
      }}
      className="relative w-full bg-transparent min-h-[70vh] md:min-h-[85vh] hidden md:flex flex-col justify-center py-16 sm:py-24 md:py-32 overflow-hidden select-none"
    >
      <div className="relative z-10 w-full mx-auto max-w-7xl px-6 sm:px-10 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-10 md:gap-14 lg:gap-16">
          {/* Kolom Kiri: Green Character (Lebih ke kiri & proporsional) */}
          <div className="md:col-span-5 flex justify-center md:justify-start lg:pl-2">
            <motion.div
              ref={charRef}
              data-hide-global-cursor="true"
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              animate={
                isHovered
                  ? { scale: 1.02 }
                  : {
                      rotate: [0, 0, 360],
                      y: [-4, 4, -4],
                    }
              }
              transition={
                isHovered
                  ? { duration: 0.25 }
                  : {
                      rotate: {
                        repeat: Infinity,
                        duration: 21.5,
                        times: [0, 0.93, 1],
                        ease: "easeInOut",
                      },
                      y: { repeat: Infinity, duration: 4.5, ease: "easeInOut" },
                      scale: { duration: 0.3 },
                      opacity: { duration: 0.4 },
                    }
              }
              onMouseEnter={() => {
                setIsHovered(true);
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("toggle-global-cursor", { detail: { hide: true } }));
                }
              }}
              onMouseLeave={() => {
                setIsHovered(false);
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("toggle-global-cursor", { detail: { hide: false } }));
                }
              }}
              className="relative w-[230px] sm:w-[280px] md:w-[320px] lg:w-[360px] xl:w-[390px] aspect-square cursor-none select-none"
            >
              <svg
                viewBox="0 0 500 500"
                style={{ overflow: "visible" }}
                className="w-full h-full drop-shadow-[0_16px_36px_rgba(47,188,129,0.18)] overflow-visible"
              >
                {/* 1. Base Green Character Body (1:1 Exact #2fbc81 fill, #000000 stroke) */}
                <path
                  d={BLOB_PATH}
                  fill="#2fbc81"
                  stroke="#000000"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />

                {/* 2. Normal Black Eyes Group with Spring Mouse Tracking */}
                <motion.g
                  style={{
                    x: eyeX,
                    y: eyeY,
                  }}
                >
                  {/* Left Eye: Black pill */}
                  <motion.rect
                    x="269.5"
                    y="115"
                    width="40"
                    height="92"
                    rx="20"
                    fill="#000000"
                    animate={{
                      scaleY: isBlinking ? 0.08 : 1,
                    }}
                    transition={{ duration: 0.12 }}
                    style={{ transformOrigin: "289.5px 161px" }}
                  />

                  {/* Right Eye: Black pill */}
                  <motion.rect
                    x="335.5"
                    y="111"
                    width="40"
                    height="92"
                    rx="20"
                    fill="#000000"
                    animate={{
                      scaleY: isBlinking ? 0.08 : 1,
                    }}
                    transition={{ duration: 0.12 }}
                    style={{ transformOrigin: "355.5px 157px" }}
                  />
                </motion.g>
              </svg>
            </motion.div>
          </div>

          {/* Kolom Kanan: Typography "LET'S TALK" & Subtitle */}
          <div className="md:col-span-7 flex flex-col justify-center items-center text-center md:items-start md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="w-full"
            >
              <h2 className="font-flux text-5xl sm:text-6xl md:text-7xl lg:text-[84px] leading-[0.88] tracking-[-0.03em] text-neutral-900 uppercase">
                {t("LET'S TALK", "MARI BICARA")}
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 sm:mt-8 max-w-[430px] font-sans text-xs sm:text-sm md:text-[14.5px] leading-relaxed text-neutral-800 font-normal opacity-90"
            >
              {t(
                "I'm most energized by projects where I can dig into complex problems, collaborate with smart people, and ship things that genuinely improve someone's day.",
                "Saya paling bersemangat dengan proyek di mana saya dapat mendalami masalah kompleks, berkolaborasi dengan orang-orang hebat, dan merilis karya yang benar-benar mempermudah hari seseorang."
              )}
            </motion.p>
          </div>
        </div>
      </div>

      {/* 5. Interactive Black Marquee Highlight copied 1:1 from HeroSection ("AWAL") */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            ref={marqueeRef}
            key="black-marquee-highlight"
            data-hide-global-cursor="true"
            initial={{ scale: 0.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.15, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 340,
              damping: 24,
              mass: 0.6,
            }}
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
            {/* 4 Corner Square Handles */}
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
