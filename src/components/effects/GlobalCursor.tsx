"use client";

import React, { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function GlobalCursor() {
  const { t } = useLanguage();
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    // Only enable on desktop fine-pointer devices with hover capability
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    let isVisible = false;
    let isHiddenByAttr = false;
    let isHiddenByEvent = false;
    let lastX = -100;
    let lastY = -100;
    let scrollRafId: number | null = null;

    const syncOpacity = () => {
      el.style.opacity = isVisible && !isHiddenByAttr && !isHiddenByEvent ? "1" : "0";
    };

    const updateStateFromTarget = (target: Element | null) => {
      const node =
        target instanceof Element ? target : (target as unknown as Node)?.parentElement;
      isHiddenByAttr = Boolean(node?.closest?.("[data-hide-global-cursor='true']"));
      const isSee = Boolean(node?.closest?.("[data-cursor-see='true']"));
      el.dataset.cursorMode = isSee ? "see" : "default";
    };

    const recheckUnderPointer = () => {
      if (!isVisible) return;
      const target = document.elementFromPoint(lastX, lastY);
      updateStateFromTarget(target);
      syncOpacity();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;

      lastX = e.clientX;
      lastY = e.clientY;
      el.style.transform = `translate3d(${lastX}px, ${lastY}px, 0)`;

      updateStateFromTarget(e.target as Element | null);
      isVisible = true;
      syncOpacity();
    };

    const handleScroll = () => {
      if (!isVisible || scrollRafId !== null) return;
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = null;
        recheckUnderPointer();
      });
    };

    const handleClick = () => {
      // Re-evaluate after DOM updates (e.g. modal opening/closing)
      requestAnimationFrame(recheckUnderPointer);
    };

    const handleToggle = (e: Event) => {
      const customEvent = e as CustomEvent<{ hide?: boolean }>;
      isHiddenByEvent = Boolean(customEvent.detail?.hide);
      syncOpacity();
    };

    const handleHide = () => {
      isVisible = false;
      el.dataset.cursorMode = "default";
      syncOpacity();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    window.addEventListener("toggle-global-cursor", handleToggle);
    document.addEventListener("mouseleave", handleHide);
    window.addEventListener("blur", handleHide);

    return () => {
      if (scrollRafId !== null) cancelAnimationFrame(scrollRafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("toggle-global-cursor", handleToggle);
      document.removeEventListener("mouseleave", handleHide);
      window.removeEventListener("blur", handleHide);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      data-cursor-mode="default"
      aria-hidden="true"
      style={{
        opacity: 0,
        transform: "translate3d(-100px, -100px, 0)",
      }}
      className="group fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference select-none will-change-transform"
    >
      {/* Solid dot (16px) that smoothly scales up to 80px "See" / "Lihat" circle */}
      <div className="-translate-x-1/2 -translate-y-1/2">
        <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] scale-[0.2] group-data-[cursor-mode=see]:scale-100">
          <span className="font-sans text-[15px] font-medium text-black tracking-[-0.01em] leading-none transition-opacity duration-200 opacity-0 group-data-[cursor-mode=see]:opacity-100">
            {t("See", "Lihat")}
          </span>
        </div>
      </div>

      {/* Speech-bubble "YOU" tag gliding outward when circle expands */}
      <div className="absolute top-0 left-0 bg-white text-black px-2.5 py-1.5 rounded-tl-none rounded-tr-full rounded-br-full rounded-bl-full font-sans text-[11px] font-medium leading-none tracking-[0.04em] uppercase whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] translate-x-[8px] translate-y-[8px] group-data-[cursor-mode=see]:translate-x-[34px] group-data-[cursor-mode=see]:translate-y-[34px]">
        YOU
      </div>
    </div>
  );
}
