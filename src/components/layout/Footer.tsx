"use client";

import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import MeasurementRuler from "./MeasurementRuler";

/**
 * Footer
 * - Desktop (md+): tape penggaris arsitektural (MeasurementRuler)
 * - Mobile (< md): footer ringkas & tombol kembali ke atas
 */
export default function Footer() {
  const { t } = useLanguage();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full relative z-20 select-none bg-white">
      <MeasurementRuler position="bottom" />

      <div className="md:hidden border-t border-neutral-200 bg-white px-5 py-5 flex items-center justify-between gap-3 text-xs font-mono text-neutral-500">
        <span>© Moch. Firmansyah</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#EDEDED] hover:bg-[#111212] hover:text-white text-[#111212] font-semibold transition-colors cursor-pointer"
        >
          <span>{t("Top", "Atas")}</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
