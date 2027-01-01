"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Cpu,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedProject } from "@/data/projectTranslations";
import { sanitizeExternalUrl, sanitizeImageSrc } from "@/lib/url";
import type { Project } from "@/types/project";

const FALLBACK_IMAGE = "/projects/manajemen-kontrakan.png";

interface CaseStudyClientProps {
  project: Project;
  otherProjects: Project[];
}

export default function CaseStudyClient({ project, otherProjects }: CaseStudyClientProps) {
  const { language, t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  const localized = getLocalizedProject(project, language);
  const displayImage = imgError
    ? FALLBACK_IMAGE
    : sanitizeImageSrc(localized.image, FALLBACK_IMAGE);
  const safeDemoUrl = sanitizeExternalUrl(localized.demoUrl);
  const safeGithubUrl = sanitizeExternalUrl(localized.githubUrl);

  // Subtle 3D Perspective Tilt for Showcase Frame
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const rotateX = useSpring(useTransform(cardY, [-0.5, 0.5], [3, -3]), {
    stiffness: 240,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(cardX, [-0.5, 0.5], [-3, 3]), {
    stiffness: 240,
    damping: 26,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cardX.set((e.clientX - rect.left) / rect.width - 0.5);
    cardY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    cardX.set(0);
    cardY.set(0);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-6 sm:px-10 py-10 sm:py-14 font-sans">
      {/* ── 1. Clean Top Breadcrumb Bar ── */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-neutral-200"
      >
        <div className="flex items-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#EDEDED] hover:bg-[#111212] hover:text-white text-[#111212] font-mono text-xs font-semibold uppercase tracking-wider transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>{t("Back to Projects", "Kembali ke Proyek")}</span>
          </Link>

          <span className="font-mono text-xs text-neutral-500 hidden sm:inline">
            {localized.category || "Web App"}
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-2.5 py-1 bg-[#FBE5A2] text-[#111212] font-semibold">
            {localized.year || "2026"}
          </span>
        </div>
      </motion.div>

      {/* ── 2. Editorial Project Hero ── */}
      <div className="space-y-5 mb-10 sm:mb-12">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          style={{ fontFamily: "var(--font-caveat), cursive" }}
          className="block text-2xl sm:text-3xl text-neutral-700 font-semibold"
        >
          {t("case study & architecture", "studi kasus & arsitektur")}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#111212] leading-[1.06]"
        >
          {localized.title}
        </motion.h1>

        {localized.subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="text-base sm:text-lg text-neutral-600 max-w-3xl leading-relaxed"
          >
            {localized.subtitle}
          </motion.p>
        )}

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="flex flex-wrap items-center gap-3 pt-2"
        >
          {safeDemoUrl && (
            <a
              href={safeDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-stretch bg-[#111212] border-2 border-[#111212] shadow-[4px_4px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all select-none group"
            >
              <span className="bg-[#00C2FF] text-[#111212] font-black px-3 py-2.5 flex items-center justify-center text-sm border-r-2 border-[#111212] font-mono">
                &gt;&gt;
              </span>
              <span className="px-5 py-2.5 font-black text-xs sm:text-sm tracking-wider text-white uppercase inline-flex items-center gap-2">
                <span>{t("Visit Live App", "Kunjungi Live")}</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          )}

          {safeGithubUrl && (
            <a
              href={safeGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#EDEDED] hover:bg-[#111212] hover:text-white text-[#111212] font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>{t("Source Code", "Kode Sumber")}</span>
            </a>
          )}
        </motion.div>
      </div>

      {/* ── 3. Showcase Frame (Cyan Figma Selection Frame + Subtle 3D Tilt) ── */}
      <div style={{ perspective: 1000 }} className="mb-14">
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="relative aspect-video w-full border-2 border-[#00C2FF] bg-[#F8F9FA] p-2 sm:p-3 shadow-sm"
        >
          {/* 4 Figma Corner Handles */}
          <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -left-1.5 z-20 pointer-events-none" />
          <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -right-1.5 z-20 pointer-events-none" />
          <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -left-1.5 z-20 pointer-events-none" />
          <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -right-1.5 z-20 pointer-events-none" />

          <div className="relative w-full h-full overflow-hidden bg-neutral-900">
            <Image
              src={displayImage}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover object-top"
              unoptimized={displayImage.startsWith("http")}
              onError={() => setImgError(true)}
            />
          </div>
        </motion.div>
      </div>

      {/* ── 4. Main 12-Column Editorial Layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-16 sm:mb-20 items-start">
        {/* Left Column (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Overview & Highlights inside Cyan Figma Selection Frame */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="relative bg-white border-2 border-[#00C2FF] p-6 sm:p-9 shadow-sm space-y-8"
          >
            <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -left-1.5 z-20 pointer-events-none" />
            <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -right-1.5 z-20 pointer-events-none" />
            <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -left-1.5 z-20 pointer-events-none" />
            <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -right-1.5 z-20 pointer-events-none" />

            <div className="absolute -top-3.5 left-4 bg-[#00C2FF] text-[#111212] font-mono text-[11px] font-black px-2.5 py-0.5 tracking-wider uppercase select-none shadow-xs">
              {t("OVERVIEW & FEATURES", "RINGKASAN & FITUR")}
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111212] mb-3">
                {t("Project concept & purpose", "Konsep & tujuan aplikasi")}
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed whitespace-pre-line">
                {localized.longDescription || localized.description}
              </p>
            </div>

            {localized.highlights && localized.highlights.length > 0 && (
              <div className="pt-6 border-t border-neutral-200">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#111212] mb-4">
                  {t("Key implementations", "Implementasi utama")}
                </h3>
                <ul className="space-y-3">
                  {localized.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2FBC81] shrink-0 mt-1" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.section>

          {/* Engineering Standards Panel */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="p-6 sm:p-8 bg-[#111212] text-white space-y-5"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#00C2FF] block mb-1">
                {t("Engineering standards", "Standar rekayasa")}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {t("Performance & security built in", "Performa & keamanan sejak awal")}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 border border-white/10 space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#FBE5A2]">
                  <Cpu className="w-4 h-4" />
                  <span>{t("Performance", "Performa")}</span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {t(
                    "Fast server rendering, efficient asset caching, code splitting, and zero layout shift.",
                    "Rendering server cepat, caching aset efisien, code splitting, dan bebas layout shift."
                  )}
                </p>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#A9DFBF]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t("Security", "Keamanan")}</span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {t(
                    "Input validation, parameterized queries, XSS prevention, and rate limiting.",
                    "Validasi input ketat, query parameterized, pencegahan XSS, dan rate limiting."
                  )}
                </p>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Right Column (4 cols): Clean Editorial Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {/* Tech Stack */}
          <div className="p-6 bg-white border border-neutral-200 space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 pb-3 border-b border-neutral-200">
              {t("Tech stack", "Teknologi")}
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-[#EDEDED] text-[#111212] font-mono text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Metadata */}
          <div className="p-6 bg-white border border-neutral-200 space-y-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 pb-3 border-b border-neutral-200">
              {t("Project details", "Detail proyek")}
            </h3>
            <dl className="divide-y divide-neutral-100 text-xs sm:text-sm">
              <div className="flex justify-between gap-2 py-2">
                <dt className="text-neutral-500">{t("Category", "Kategori")}</dt>
                <dd className="font-medium text-[#111212] text-right">{localized.category}</dd>
              </div>
              <div className="flex justify-between gap-2 py-2">
                <dt className="text-neutral-500">{t("Year", "Tahun")}</dt>
                <dd className="font-medium text-[#111212]">{localized.year || "2026"}</dd>
              </div>
              <div className="flex justify-between gap-2 py-2">
                <dt className="text-neutral-500">{t("Developer", "Pengembang")}</dt>
                <dd className="font-medium text-[#111212]">Moch. Firmansyah</dd>
              </div>
              <div className="flex justify-between gap-2 py-2">
                <dt className="text-neutral-500">{t("Deployment", "Deployment")}</dt>
                <dd className="font-medium text-[#111212]">Vercel</dd>
              </div>
            </dl>
            {localized.metrics && (
              <div className="pt-2">
                <span className="block px-3 py-2 bg-[#FBE5A2]/70 text-[#593E08] font-mono text-xs font-medium">
                  {localized.metrics}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── 5. Explore Other Works ── */}
      {otherProjects.length > 0 && (
        <section className="pt-12 border-t border-neutral-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 block mb-1">
                {t("Next case studies", "Studi kasus lainnya")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111212]">
                {t("Explore other works", "Jelajahi proyek lainnya")}
              </h2>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#EDEDED] hover:bg-[#111212] hover:text-white text-[#111212] font-mono text-xs font-semibold uppercase tracking-wider transition-colors w-fit"
            >
              <span>{t("All Projects", "Semua Proyek")}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {otherProjects.map((other) => {
              const otherLocalized = getLocalizedProject(other, language);
              const otherImage = sanitizeImageSrc(otherLocalized.image, FALLBACK_IMAGE);
              const otherDemoUrl = sanitizeExternalUrl(otherLocalized.demoUrl);
              return (
              <article
                key={otherLocalized.id}
                className="bg-white border border-neutral-200 hover:border-[#111212] transition-colors flex flex-col justify-between group"
              >
                <Link
                  href={`/projects/${otherLocalized.id}`}
                  data-cursor-see="true"
                  className="block"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F9FA] border-b border-neutral-200">
                    <Image
                      src={otherImage}
                      alt={otherLocalized.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      unoptimized={otherImage.startsWith("http")}
                    />
                  </div>
                </Link>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5 font-mono text-xs text-neutral-500">
                      <span>{otherLocalized.category}</span>
                      <span>{otherLocalized.year || "2026"}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#111212] mb-1.5">
                      {otherLocalized.title}
                    </h3>
                    <p className="text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                      {otherLocalized.subtitle || otherLocalized.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-neutral-100">
                    <Link
                      href={`/projects/${otherLocalized.id}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#111212] hover:text-[#0089B8] transition-colors"
                    >
                      <span>{t("View case study", "Lihat studi kasus")}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    {otherDemoUrl && (
                      <a
                        href={otherDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-[#EDEDED] hover:bg-[#111212] hover:text-white text-[#111212] transition-colors"
                        title={t("Live demo", "Demo langsung")}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
