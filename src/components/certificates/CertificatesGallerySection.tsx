"use client";

import React, { useState, useMemo, useCallback, useEffect, memo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { sanitizeExternalUrl } from "@/lib/url";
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
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const INITIAL_VISIBLE_COUNT = 6;

function CertIcon({
  type,
  className = "w-4 h-4 text-[#111212]",
}: {
  type: Certificate["iconType"];
  className?: string;
}) {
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

interface CertificateCardProps {
  cert: Certificate;
  language: "EN" | "ID";
  onSelect: (cert: Certificate) => void;
}

const CertificateCard = memo(function CertificateCard({
  cert,
  language,
  onSelect,
}: CertificateCardProps) {
  const dateStr = language === "ID" ? cert.issueDateId : cert.issueDateEn;

  return (
    <div
      role="button"
      tabIndex={0}
      data-cursor-see="true"
      onClick={() => onSelect(cert)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(cert);
        }
      }}
      className="group flex flex-col w-full cursor-pointer select-none [content-visibility:auto] [contain-intrinsic-size:320px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2FF]"
    >
      {/* Top Image Box (optimized responsive thumbnail) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 border border-neutral-200">
        <Image
          src={cert.image}
          alt={cert.title}
          fill
          quality={75}
          decoding="async"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200 ease-out"
        />
      </div>

      {/* Bottom Footer Bar */}
      <div className="p-4 bg-white flex items-center gap-3 border border-t-0 border-neutral-200">
        <div
          style={{ backgroundColor: getCategoryBadgeBg(cert.category) }}
          className="w-8 h-8 rounded-none flex items-center justify-center shrink-0"
        >
          <CertIcon type={cert.iconType} className="w-4 h-4 text-[#111212]" />
        </div>

        <div className="flex flex-col gap-0.5 min-w-0 flex-1">
          <h3 className="font-sans text-base font-medium text-[#111212] group-hover:text-neutral-600 transition-colors truncate leading-snug">
            {cert.title}
          </h3>
          <p className="font-sans text-sm font-medium text-[#767777] truncate">
            {dateStr} • {cert.issuer}
          </p>
        </div>
      </div>
    </div>
  );
});

export default function CertificatesGallerySection() {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const handleSelectCert = useCallback((cert: Certificate) => {
    setActiveCert(cert);
    setCopiedId(false);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveCert(null);
  }, []);

  // Close modal on ESC key & lock background scroll while modal is open
  useEffect(() => {
    if (!activeCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCert(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCert]);

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === "all") {
      return CERTIFICATES_DATA;
    }
    return CERTIFICATES_DATA.filter((cert) => cert.category === selectedCategory);
  }, [selectedCategory]);

  const visibleCertificates = useMemo(() => {
    if (showAll) return filteredCertificates;
    return filteredCertificates.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredCertificates, showAll]);

  const hasMore = filteredCertificates.length > INITIAL_VISIBLE_COUNT;
  const remainingCount = filteredCertificates.length - INITIAL_VISIBLE_COUNT;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: CERTIFICATES_DATA.length };
    for (const cert of CERTIFICATES_DATA) {
      counts[cert.category] = (counts[cert.category] || 0) + 1;
    }
    return counts;
  }, []);

  const handleCopyCredential = (idText: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(idText)
        .then(() => {
          setCopiedId(true);
          setTimeout(() => setCopiedId(false), 2000);
        })
        .catch(() => {});
    }
  };

  const activeVerifyUrl = activeCert
    ? sanitizeExternalUrl(activeCert.credentialUrl)
    : null;

  return (
    <section className="w-full pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-28">
      <div className="w-full max-w-[1800px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 xl:px-28">
        {/* 1. Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="w-full mb-8 sm:mb-12"
        >
          <h1 className="font-flux text-[clamp(2.25rem,10vw,9.375rem)] font-black text-[#111212] leading-[0.82] tracking-[-0.025em] uppercase select-none text-left">
            {t("CERTIFICATES", "SERTIFIKAT")}
          </h1>
        </motion.div>

        {/* 2. Clean Editorial Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 sm:mb-12 scrollbar-none select-none">
          {CERTIFICATE_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.key;
            const count = categoryCounts[cat.key] || 0;
            const label = language === "ID" ? cat.labelId : cat.labelEn;

            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.key);
                  setShowAll(false);
                }}
                className={`px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 ${
                  isActive
                    ? "bg-[#111212] text-white"
                    : "bg-[#EDEDED] text-[#111212] hover:bg-neutral-200"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-white/80 text-neutral-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3. Three-Column Card Grid (zero layout-thrash, memoized cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleCertificates.map((cert) => (
            <CertificateCard
              key={cert.id}
              cert={cert}
              language={language}
              onSelect={handleSelectCert}
            />
          ))}
        </div>

        {/* Show More / Show Less Toggle */}
        {hasMore && (
          <div className="mt-10 sm:mt-12 flex flex-col items-center gap-3 select-none">
            <span className="font-mono text-xs text-neutral-500">
              {t(
                `Showing ${visibleCertificates.length} of ${filteredCertificates.length} certificates`,
                `Menampilkan ${visibleCertificates.length} dari ${filteredCertificates.length} sertifikat`
              )}
            </span>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="bg-[#111212] hover:bg-[#00C2FF] hover:text-[#111212] text-white font-mono text-xs font-semibold uppercase tracking-wider px-6 py-3 inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {showAll ? (
                <>
                  <span>{t("Show Less", "Tampilkan Lebih Sedikit")}</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>
                    {t(
                      `Show More (+${remainingCount})`,
                      `Lihat Semua (+${remainingCount})`
                    )}
                  </span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Empty State */}
        {filteredCertificates.length === 0 && (
          <div className="text-center py-16 bg-white border border-neutral-200 p-8 my-8">
            <Award className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-neutral-800">
              {t(
                "No certificates found in this category",
                "Tidak ada sertifikat dalam kategori ini"
              )}
            </h3>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setShowAll(false);
              }}
              className="mt-4 px-4 py-2 bg-[#111212] hover:bg-[#00C2FF] hover:text-[#111212] text-white font-mono font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              {t("Show All Certificates", "Tampilkan Semua Sertifikat")}
            </button>
          </div>
        )}
      </div>

      {/* 4. Certificate Detail Modal / Lightbox (no full-screen backdrop blur, Lenis-safe) */}
      <AnimatePresence>
        {activeCert && (
          <div
            data-lenis-prevent
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            {/* Solid translucent backdrop (zero GPU blur cost) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-black/65"
            />

            {/* Figma Selection Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="relative w-full max-w-3xl bg-white border-2 border-[#00C2FF] shadow-2xl z-10 my-8 flex flex-col max-h-[90vh]"
            >
              {/* 4 Figma Corner Handles */}
              <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -left-1.5 z-20 pointer-events-none" />
              <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -right-1.5 z-20 pointer-events-none" />
              <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -left-1.5 z-20 pointer-events-none" />
              <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -right-1.5 z-20 pointer-events-none" />

              {/* Top-Left Figma Tag */}
              <div className="absolute -top-3.5 left-4 bg-[#00C2FF] text-[#111212] font-mono text-[11px] font-black px-2.5 py-0.5 tracking-wider uppercase select-none shadow-xs inline-flex items-center gap-1.5 z-20">
                <BadgeCheck className="w-3.5 h-3.5" />
                <span>{t("VERIFIED CREDENTIAL", "SERTIFIKAT TERVERIFIKASI")}</span>
              </div>

              {/* Clean Modal Top Bar */}
              <div className="pt-5 pb-3 px-5 sm:px-7 border-b border-neutral-200 flex items-center justify-between shrink-0 select-none">
                <span className="font-mono text-xs text-neutral-500">
                  {language === "ID"
                    ? activeCert.categoryLabelId
                    : activeCert.categoryLabelEn}
                </span>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label={t("Close modal", "Tutup jendela")}
                  className="px-2.5 py-1.5 inline-flex items-center gap-1.5 bg-[#EDEDED] hover:bg-[#111212] hover:text-white text-[#111212] font-mono text-xs font-semibold cursor-pointer transition-colors"
                >
                  <span>{t("Close", "Tutup")}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Scrollable Content Body */}
              <div
                data-lenis-prevent
                className="overflow-y-auto overscroll-contain p-5 sm:p-7 space-y-6"
              >
                {/* Full Aspect Certificate Visual */}
                <div className="relative aspect-[16/10] w-full bg-[#F8F9FA] border border-neutral-200 overflow-hidden flex items-center justify-center">
                  <Image
                    src={activeCert.image}
                    alt={activeCert.title}
                    fill
                    quality={85}
                    sizes="(max-width: 768px) 92vw, 768px"
                    className="object-contain"
                    priority
                  />
                </div>

                {/* Main Details Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#111212] leading-tight tracking-tight">
                      {activeCert.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-neutral-600">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Building2 className="w-4 h-4 text-neutral-400" />
                        {activeCert.issuer}
                      </span>
                      <span className="text-neutral-300">•</span>
                      <span className="flex items-center gap-1.5 font-medium">
                        <Calendar className="w-4 h-4 text-neutral-400" />
                        {language === "ID"
                          ? activeCert.issueDateId
                          : activeCert.issueDateEn}
                      </span>
                    </div>
                  </div>

                  {/* Copy Credential ID Box */}
                  <div className="p-3 bg-[#F8F9FA] shrink-0 text-left">
                    <span className="block text-[10px] font-mono text-neutral-500 uppercase tracking-wider mb-1">
                      {t("CREDENTIAL ID", "ID KREDENSIAL")}
                    </span>
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-mono font-semibold text-[#111212]">
                        {activeCert.credentialId}
                      </code>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyCredential(activeCert.credentialId)
                        }
                        title={t("Copy ID", "Salin ID")}
                        className="p-1.5 bg-white hover:bg-[#EDEDED] text-neutral-700 transition-colors cursor-pointer"
                      >
                        {copiedId ? (
                          <Check className="w-3.5 h-3.5 text-[#2FBC81]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="border-t border-neutral-200 pt-4">
                  <h4 className="text-[11px] font-mono uppercase text-neutral-500 tracking-wider mb-2">
                    {t("Overview & Scope", "Ringkasan & Cakupan")}
                  </h4>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-normal">
                    {language === "ID"
                      ? activeCert.descriptionId
                      : activeCert.descriptionEn}
                  </p>
                </div>

                {/* Covered Skills */}
                <div className="border-t border-neutral-200 pt-4">
                  <h4 className="text-[11px] font-mono uppercase text-neutral-500 tracking-wider mb-2.5">
                    {t("Validated Competencies", "Kompetensi Tervalidasi")}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeCert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-[#EDEDED] text-[#111212] text-xs font-mono font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="p-4 sm:p-5 border-t border-neutral-200 bg-[#F8F9FA] flex items-center justify-between gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 bg-[#EDEDED] hover:bg-neutral-200 text-[#111212] font-mono text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
                >
                  {t("Close", "Tutup")}
                </button>

                {activeVerifyUrl && (
                  <a
                    href={activeVerifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#111212] hover:bg-[#00C2FF] hover:text-[#111212] text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <span>{t("Verify Credential", "Verifikasi Kredensial")}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
