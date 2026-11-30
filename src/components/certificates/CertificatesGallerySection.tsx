"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import {
  CERTIFICATES_DATA,
  CERTIFICATE_CATEGORIES,
  Certificate,
} from "@/data/certificatesData";
import {
  Trophy,
  Cloud,
  Sparkles,
  ShieldCheck,
  Code2,
  Database,
  Terminal,
  ExternalLink,
  Copy,
  Check,
  X,
  Award,
  Calendar,
  Building2,
  BadgeCheck,
} from "lucide-react";

function CertIcon({ type, className = "w-4 h-4 text-[#111212]" }: { type: Certificate["iconType"]; className?: string }) {
  switch (type) {
    case "trophy":
      return <Trophy className={className} />;
    case "cloud":
      return <Cloud className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
    case "code":
      return <Code2 className={className} />;
    case "database":
      return <Database className={className} />;
    case "terminal":
      return <Terminal className={className} />;
    default:
      return <Award className={className} />;
  }
}

/**
 * Exact Nudge Folio Category Badge Colors:
 * - Mint: #A1DFC5
 * - Cyan: #A4E5F8
 * - Warm Yellow: #F5DDA1
 * - Pink: #FABED1
 */
function getCategoryBadgeBg(category: Certificate["category"]): string {
  switch (category) {
    case "cloud-ai":
      return "#A1DFC5";
    case "security":
      return "#A4E5F8";
    case "workshop":
      return "#F5DDA1";
    default:
      return "#FABED1";
  }
}

export default function CertificatesGallerySection() {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  // Close modal on ESC key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCert(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filter logic
  const filteredCertificates = useMemo(() => {
    if (selectedCategory === "all") {
      return CERTIFICATES_DATA;
    }
    return CERTIFICATES_DATA.filter((cert) => cert.category === selectedCategory);
  }, [selectedCategory]);

  // Counts for tabs
  const getCategoryCount = (categoryKey: string) => {
    if (categoryKey === "all") return CERTIFICATES_DATA.length;
    return CERTIFICATES_DATA.filter((c) => c.category === categoryKey).length;
  };

  const handleCopyCredential = (idText: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(idText);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  return (
    <section className="w-full pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-28">
      {/* 1:1 Matching Nudge Folio Container (max-w-[1800px] with responsive padding) */}
      <div className="max-w-[1800px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 xl:px-28">
        {/* 1. Page Title (1:1 with Nudge Folio "JOURNAL" title in Flux Variable font) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full mb-8 sm:mb-12"
        >
          <h1 className="font-flux text-6xl sm:text-7xl md:text-8xl lg:text-[120px] xl:text-[150px] font-black text-[#111212] leading-[0.8] tracking-[-0.025em] uppercase select-none text-left">
            CERTIFICATES
          </h1>
        </motion.div>

        {/* 2. Category Filter Tabs (Requested extra feature: clean pill buttons with counts) */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 mb-10 sm:mb-12 scrollbar-none select-none">
          {CERTIFICATE_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.key;
            const count = getCategoryCount(cat.key);
            const label = language === "ID" ? cat.labelId : cat.labelEn;

            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3.5 sm:px-4.5 py-2 text-xs sm:text-[13px] font-extrabold uppercase tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 border ${
                  isActive
                    ? "bg-[#00C2FF] text-black border-black shadow-[2px_2px_0px_#000]"
                    : "bg-white text-neutral-700 border-neutral-300 hover:border-black hover:bg-neutral-50"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-xs ${
                    isActive
                      ? "bg-black text-[#00C2FF]"
                      : "bg-neutral-100 text-neutral-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3. Three-Column Card Grid (1:1 with Nudge Folio Blog/Journal Grid, gap: 32px) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert, index) => {
              const title = cert.title;
              const dateStr = language === "ID" ? cert.issueDateId : cert.issueDateEn;

              return (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  onClick={() => {
                    setActiveCert(cert);
                    setCopiedId(false);
                  }}
                  className="group flex flex-col w-full cursor-pointer select-none"
                >
                  {/* Top Image Box (16:10 landscape with smooth hover zoom) */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 border border-neutral-200">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300 ease-out"
                    />
                  </div>

                  {/* Bottom Footer Bar (1:1 with Nudge Folio .framer-1le749p "Category + Text") */}
                  <div className="p-4 bg-white flex items-center gap-3 border border-t-0 border-neutral-200">
                    {/* Square Category Icon Badge (32px x 32px, 0 border-radius) */}
                    <div
                      style={{ backgroundColor: getCategoryBadgeBg(cert.category) }}
                      className="w-8 h-8 rounded-none flex items-center justify-center shrink-0"
                    >
                      <CertIcon type={cert.iconType} className="w-4 h-4 text-[#111212]" />
                    </div>

                    {/* Text Column: Title (16px) & Date/Issuer (14px) */}
                    <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                      <h3 className="font-sans text-base font-medium text-[#111212] group-hover:text-neutral-600 transition-colors truncate leading-snug">
                        {title}
                      </h3>
                      <p className="font-sans text-sm font-medium text-[#767777] truncate">
                        {dateStr} • {cert.issuer}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredCertificates.length === 0 && (
          <div className="text-center py-16 bg-white border border-neutral-200 p-8 my-8">
            <Award className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-neutral-800">
              {t("No certificates found in this category", "Tidak ada sertifikat dalam kategori ini")}
            </h3>
            <button
              onClick={() => setSelectedCategory("all")}
              className="mt-4 px-4 py-2 bg-[#00C2FF] text-black font-extrabold text-xs uppercase tracking-wider border border-black shadow-[2px_2px_0px_#000] cursor-pointer"
            >
              {t("Show All Certificates", "Tampilkan Semua Sertifikat")}
            </button>
          </div>
        )}
      </div>

      {/* 4. Certificate Detail Modal / Lightbox */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="relative w-full max-w-3xl bg-white border-2 border-black shadow-[8px_8px_0px_#000] overflow-hidden z-10 my-8 flex flex-col max-h-[90vh]"
            >
              {/* Modal Top Title Bar */}
              <div className="h-11 border-b border-black bg-neutral-100 flex items-center justify-between px-4 shrink-0 select-none">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500 border border-black" />
                  <div className="w-3 h-3 rounded-full bg-amber-400 border border-black" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500 border border-black" />
                  <span className="ml-2 font-mono text-xs font-bold text-neutral-700">
                    [CREDENTIAL VIEWER: {activeCert.credentialId}]
                  </span>
                </div>
                <button
                  onClick={() => setActiveCert(null)}
                  aria-label="Close modal"
                  className="w-7 h-7 flex items-center justify-center border border-black bg-white hover:bg-neutral-200 text-black cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Content Body */}
              <div className="overflow-y-auto p-5 sm:p-7 space-y-6">
                {/* Full Aspect Certificate Visual */}
                <div className="relative aspect-[16/10] w-full bg-neutral-100 border border-black overflow-hidden shadow-inner flex items-center justify-center">
                  <Image
                    src={activeCert.image}
                    alt={activeCert.title}
                    fill
                    unoptimized
                    className="object-contain"
                    priority
                  />
                </div>

                {/* Main Details Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[11px] font-mono font-bold border border-emerald-300">
                        <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
                        {t("VERIFIED CREDENTIAL", "SERTIFIKAT TERVERIFIKASI")}
                      </span>
                      <span className="text-xs font-mono text-neutral-500">
                        {language === "ID" ? activeCert.categoryLabelId : activeCert.categoryLabelEn}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-black text-neutral-900 leading-tight">
                      {activeCert.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-neutral-600 pt-1">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Building2 className="w-4 h-4 text-neutral-400" />
                        {activeCert.issuer}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5 font-medium">
                        <Calendar className="w-4 h-4 text-neutral-400" />
                        {language === "ID" ? activeCert.issueDateId : activeCert.issueDateEn}
                      </span>
                    </div>
                  </div>

                  {/* Copy Credential ID Box */}
                  <div className="p-3 bg-neutral-50 border border-neutral-300 rounded-none shrink-0 text-left">
                    <span className="block text-[10px] font-mono text-neutral-500 uppercase tracking-wider mb-1">
                      {t("CREDENTIAL ID", "ID KREDENSIAL")}
                    </span>
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-mono font-bold text-neutral-800">
                        {activeCert.credentialId}
                      </code>
                      <button
                        onClick={() => handleCopyCredential(activeCert.credentialId)}
                        title="Copy ID"
                        className="p-1 hover:bg-neutral-200 text-neutral-700 transition-colors cursor-pointer border border-neutral-300"
                      >
                        {copiedId ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="border-t border-neutral-200 pt-4">
                  <h4 className="text-xs font-black font-mono uppercase text-neutral-400 tracking-wider mb-2">
                    {t("OVERVIEW & SCOPE", "RINGKASAN & CAKUPAN")}
                  </h4>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-normal">
                    {language === "ID" ? activeCert.descriptionId : activeCert.descriptionEn}
                  </p>
                </div>

                {/* Covered Skills */}
                <div className="border-t border-neutral-200 pt-4">
                  <h4 className="text-xs font-black font-mono uppercase text-neutral-400 tracking-wider mb-2.5">
                    {t("VALIDATED COMPETENCIES", "KOMPETENSI TERVALIDASI")}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeCert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-neutral-100 text-neutral-800 text-xs font-mono font-semibold border border-neutral-300"
                      >
                        #{skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="p-4 sm:p-5 border-t border-black bg-neutral-50 flex items-center justify-between gap-3 shrink-0">
                <button
                  onClick={() => setActiveCert(null)}
                  className="px-4 py-2 border border-black bg-white hover:bg-neutral-100 text-neutral-800 text-xs font-black uppercase tracking-wider cursor-pointer shadow-[2px_2px_0px_#000]"
                >
                  {t("Close", "Tutup")}
                </button>

                <a
                  href={activeCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 border border-black bg-[#00C2FF] hover:bg-[#00b0e8] text-black text-xs font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-[2px_2px_0px_#000] hover:shadow-[3px_3px_0px_#000] transition-all"
                >
                  <span>{t("Verify Credential", "Verifikasi Kredensial")}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
