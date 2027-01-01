"use client";

import { memo, useEffect, useRef } from "react";

const RULER_TICKS = Array.from({ length: 350 }, (_, i) => -500 + i * 10);

/**
 * MeasurementRuler
 * Tape penggaris modular arsitektural (Figma-style measurement ruler).
 * Direct DOM translate3d + IntersectionObserver = 0 React re-render saat gerak mouse.
 */
function MeasurementRuler({
  position = "top",
  className = "",
}: {
  position?: "top" | "bottom";
  className?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const hasFinePointer = window.matchMedia("(any-pointer: fine)").matches;
    if (!hasFinePointer) return;

    let isVisible = true;
    let listening = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) return;
      const delta = (e.clientX - window.innerWidth / 2) * 0.12;
      track.style.transform = `translate3d(${delta}px, 0, 0)`;
    };

    const startListening = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    };

    const stopListening = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("mousemove", handleMouseMove);
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) startListening();
      else stopListening();
    });

    observer.observe(wrapper);

    return () => {
      observer.disconnect();
      stopListening();
    };
  }, []);

  const isBottom = position === "bottom";

  return (
    <div
      ref={wrapperRef}
      className={`hidden md:block w-full h-11 sm:h-12 ${
        isBottom ? "border-t" : "border-b"
      } border-neutral-300 bg-white overflow-hidden relative select-none shrink-0 z-20 pointer-events-none ${className}`}
    >
      <div
        ref={trackRef}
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
              className={`absolute ${
                isBottom ? "bottom-0" : "top-0"
              } flex flex-col items-center pointer-events-none`}
              style={{ left: `${val}px` }}
            >
              {isBottom && isMajor && val >= 0 && (
                <span className="font-mono text-[9px] sm:text-[10px] font-bold text-neutral-500 mb-0.5 -translate-x-1/2 select-none tracking-tight">
                  {val}
                </span>
              )}
              <div
                className={`w-[1px] ${
                  isMajor
                    ? "h-3.5 sm:h-4 bg-neutral-400"
                    : isMedium
                    ? "h-2 sm:h-2.5 bg-neutral-300"
                    : "h-1 sm:h-1.5 bg-neutral-200"
                }`}
              />
              {!isBottom && isMajor && val >= 0 && (
                <span className="font-mono text-[9px] sm:text-[10px] font-bold text-neutral-500 mt-0.5 -translate-x-1/2 select-none tracking-tight">
                  {val}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default memo(MeasurementRuler);
