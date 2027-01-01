"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [displayText, setDisplayText] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lock scroll during greeting preloader
    document.body.style.overflow = "hidden";

    let isCancelled = false;

    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    async function runTypewriter() {
      let isId = false;
      try {
        isId = localStorage.getItem("preferred_lang") === "ID";
      } catch {
        // ignore storage errors
      }

      await sleep(250); // initial brief pause

      // 1. Type greeting
      const phrase1 = isId ? "Halo!" : "Hey There!";
      for (let i = 1; i <= phrase1.length; i++) {
        if (isCancelled) return;
        setDisplayText(phrase1.substring(0, i));
        await sleep(55);
      }

      await sleep(750);

      // 2. Delete greeting
      for (let i = phrase1.length; i >= 0; i--) {
        if (isCancelled) return;
        setDisplayText(phrase1.substring(0, i));
        await sleep(28);
      }

      await sleep(150);

      // 3. Type welcome
      const phrase2 = isId ? "Selamat Datang" : "Welcome";
      for (let i = 1; i <= phrase2.length; i++) {
        if (isCancelled) return;
        setDisplayText(phrase2.substring(0, i));
        await sleep(65);
      }

      // Pause on "Welcome"
      await sleep(700);

      if (isCancelled) return;
      document.body.style.overflow = "unset";
      setIsLoading(false);
    }

    runTypewriter();

    return () => {
      isCancelled = true;
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="greeting-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-white select-none overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            backgroundPosition: "top center",
          }}
        >
          {/* Cyan Speech Bubble 1:1 with Image 2 (Dynamically hugs and shrinks with the typed text) */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 1.1, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="relative px-7 py-4 sm:px-9 sm:py-5 bg-[#00C2FF] rounded-2xl rounded-tl-xs border-[2.5px] border-black shadow-[4px_4px_0px_#000] inline-flex items-center justify-center w-fit max-w-[90vw] min-h-[64px] sm:min-h-[76px] whitespace-nowrap"
          >
            <span className="font-sans font-extrabold text-2xl sm:text-3xl md:text-4xl text-black tracking-tight inline-flex items-center">
              {displayText || "\u00A0"}
              <span className="inline-block w-[3px] h-7 sm:h-9 bg-black ml-1.5 animate-pulse align-middle" />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
