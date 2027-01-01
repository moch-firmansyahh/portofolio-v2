"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasFinePointer = window.matchMedia("(any-pointer: fine)").matches;

    // Respect reduced-motion & keep native 120Hz scrolling on pure touch devices
    if (prefersReducedMotion || !hasFinePointer) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      orientation: "vertical",
      gestureOrientation: "vertical",
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
