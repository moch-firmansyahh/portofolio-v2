"use client";

import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen bg-[#EFEFEF] bg-blueprint-grid text-[#111212] selection:bg-neutral-900 selection:text-white">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-24 md:py-32">
        <div className="max-w-xl w-full flex flex-col items-center text-center">
          {/* Figma Blue Selection Frame */}
          <div className="relative inline-block px-8 sm:px-12 py-6 border-2 border-[#00C2FF] bg-white/80 mb-8">
            <span className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-[#00C2FF]" />
            <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-[#00C2FF]" />
            <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-[#00C2FF]" />
            <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-[#00C2FF]" />

            <span className="absolute -top-7 left-0 px-2 py-0.5 bg-[#00C2FF] text-white font-mono text-[10px] font-semibold tracking-widest uppercase">
              {t("FRAME: 404 NOT FOUND", "FRAME: 404 TIDAK DITEMUKAN")}
            </span>

            <h1 className="font-flux text-7xl sm:text-9xl leading-none tracking-tight text-[#111212] select-none">
              404
            </h1>
          </div>

          <h2 className="font-mono text-lg sm:text-2xl font-semibold text-[#111212] mb-3">
            {t(
              "Looks like this page drifted off the canvas.",
              "Sepertinya halaman ini keluar dari kanvas."
            )}
          </h2>

          <p className="font-mono text-sm text-[#4B5563] max-w-md mb-8 leading-relaxed">
            {t(
              "The URL you opened doesn't exist or has been moved. Head back home or explore my selected projects.",
              "URL yang Anda buka tidak ditemukan atau telah dipindahkan. Kembali ke beranda atau jelajahi daftar proyek saya."
            )}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111212] text-white font-mono text-xs sm:text-sm font-medium border border-[#111212] hover:bg-neutral-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t("Back to Home", "Kembali ke Beranda")}</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#111212] font-mono text-xs sm:text-sm font-medium border border-[#111212] hover:bg-[#F5F5F5] transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span>{t("View Projects", "Lihat Proyek")}</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
