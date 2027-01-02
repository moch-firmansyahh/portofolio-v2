"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { getExperienceAnchorId } from "@/components/experience/ExperienceTimelineSection";
import type { ExperienceItem } from "@/types/experience";
import { ArrowDown } from "lucide-react";

interface ExperienceHeroProps {
  experiences?: ExperienceItem[];
}

interface StationMeta {
  exp: ExperienceItem;
  anchorId: string;
  yearTag: string;
  shortLabel: string;
  shortRole: string;
  localizedRole: string;
  localizedPeriod: string;
  isOngoing: boolean;
}

function isOngoingPeriod(period: string): boolean {
  const lower = period.toLowerCase();
  return ["present", "sekarang", "current", "saat ini", "now", "skrg"].some((kw) =>
    lower.includes(kw)
  );
}

function extractYearTag(period: string, ongoing: boolean): string {
  if (ongoing) return "NOW";
  const match = period.match(/\b(19\d\d|20\d\d)\b/);
  return match ? match[1] : period.split("–")[0].split("-")[0].trim() || "LOG";
}

function FigmaCareerBar({ experiences }: { experiences: ExperienceItem[] }) {
  const { t } = useLanguage();

  const stations = useMemo<StationMeta[]>(() => {
    // Reverse so progression flows chronologically left-to-right (oldest → newest)
    return [...experiences].reverse().map((exp, idx) => {
      const c = (exp.company || "").toLowerCase();
      const r = (exp.role || "").toLowerCase();
      const ongoing = isOngoingPeriod(exp.period || "");
      const yearTag = extractYearTag(exp.period || "", ongoing);

      let shortLabel = (exp.company || "Station").split(/\s+/).slice(0, 2).join(" ");
      let shortRole = exp.role || "";
      let localizedRole = exp.role || "";
      let localizedPeriod = exp.period || "";

      if (c.includes("reacteev")) {
        shortLabel = "Reacteev";
        shortRole = t("Full Stack Intern", "Magang Full Stack");
        localizedRole = t("Full Stack Developer Intern", "Magang Full Stack Developer");
        localizedPeriod = t("Nov 2026 – Present", "Nov 2026 – Sekarang");
      } else if (c.includes("telkomsel") || c.includes("virtuship")) {
        shortLabel = "Telkomsel";
        shortRole = t("IT Virtual Intern", "Virtual Intern IT");
        localizedRole = t("Virtual Intern, Information Technology", "Virtual Intern, Teknologi Informasi");
        localizedPeriod = t("Nov 2026 – Present", "Nov 2026 – Sekarang");
      } else if (r.includes("kepala") || r.includes("head") || r.includes("lead")) {
        shortLabel = "CCI Web Lead";
        shortRole = t("Head of Web Dev", "Kadiv Web Dev");
        localizedRole = t("Head of Web Development Division", "Kepala Divisi Web Development");
        localizedPeriod = t("Nov 2026 – Present", "Nov 2026 – Sekarang");
      } else if (c.includes("central computer") || c.includes("cci")) {
        shortLabel = "CCI Front-End";
        shortRole = t("Study Group FE", "Study Group FE");
        localizedRole = t("Front-End Web Developer Study Group", "Study Group Front-End Web Developer");
        localizedPeriod = "Feb 2026 – Nov 2026";
      } else if (c.includes("laboratory") || c.includes("cps")) {
        shortLabel = "CPS Lab";
        shortRole = t("Full Stack SG", "SG Full Stack");
        localizedRole = t("Full Stack Web Developer Study Group", "Study Group Full Stack Web Developer");
        localizedPeriod = t("Nov 2025 – Dec 2025", "Nov 2025 – Des 2025");
      } else if (c.includes("gdg")) {
        shortLabel = "GDGoC";
        shortRole = t("Web Dev SG", "SG Web Dev");
        localizedRole = t("Web Developer Study Group", "Study Group Web Developer");
        localizedPeriod = "Nov 2024 – Jun 2025";
      }

      return {
        exp,
        anchorId: getExperienceAnchorId(exp, idx),
        yearTag,
        shortLabel,
        shortRole,
        localizedRole,
        localizedPeriod,
        isOngoing: ongoing,
      };
    });
  }, [experiences, t]);

  const [inspectedIndex, setInspectedIndex] = useState<number>(
    Math.max(0, experiences.length - 1)
  );

  if (stations.length === 0) return null;

  const safeIndex = Math.min(inspectedIndex, stations.length - 1);
  const activeStation = stations[safeIndex];
  const ongoingCount = stations.filter((s) => s.isOngoing).length;

  const handleJump = (anchorId: string) => {
    window.dispatchEvent(
      new CustomEvent("experience-jump-to", { detail: { anchorId } })
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
      className="relative w-full border-2 border-[#00C2FF] bg-white p-5 sm:p-7 pt-8 shadow-sm text-left"
    >
      {/* 4 Figma Corner Handles */}
      <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -left-1.5 z-20 pointer-events-none" />
      <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -right-1.5 z-20 pointer-events-none" />
      <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -left-1.5 z-20 pointer-events-none" />
      <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -right-1.5 z-20 pointer-events-none" />

      {/* Top-Left Figma Tag */}
      <div className="absolute -top-3.5 left-4 bg-[#00C2FF] text-[#111212] font-mono text-[11px] font-black px-2.5 py-0.5 tracking-wider uppercase select-none shadow-xs">
        {t("JOURNEY 2024 – NOW", "PERJALANAN 2024 – SEKARANG")}
      </div>

      {/* Subtle Summary Row */}
      <div className="flex flex-wrap items-center justify-end gap-2 mb-5 text-xs font-mono text-neutral-500">
        <div className="flex items-center gap-2">
          {ongoingCount > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#A9DFBF]/50 text-[#0D4834] font-semibold">
              {ongoingCount} {t("Active", "Aktif")}
            </span>
          )}
          <span className="px-2.5 py-0.5 bg-[#EDEDED] text-[#111212] font-semibold">
            {stations.length} {t("Milestones", "Tahap")}
          </span>
        </div>
      </div>

      {/* Horizontal Career Track */}
      <div className="overflow-x-auto scrollbar-none pb-1">
        <div className="relative min-w-[600px] flex items-start justify-between gap-3 pt-1">
          {/* Sleek Cyan Line */}
          <div className="absolute left-[10%] right-[10%] top-[41px] h-0.5 bg-[#00C2FF]/35 pointer-events-none overflow-hidden">
            <motion.div
              animate={{ left: ["-20%", "120%"] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-[#00C2FF] to-transparent"
            />
          </div>

          {stations.map((station, idx) => {
            const isActive = idx === safeIndex;

            return (
              <button
                key={station.anchorId}
                type="button"
                onMouseEnter={() => setInspectedIndex(idx)}
                onFocus={() => setInspectedIndex(idx)}
                onClick={() => handleJump(station.anchorId)}
                className="relative z-10 flex-1 flex flex-col items-center text-center group cursor-pointer focus:outline-none select-none"
              >
                {/* Year / Status Pill */}
                <span
                  className={`mb-3 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1 ${
                    station.isOngoing
                      ? "bg-[#FEF08A] text-[#111212]"
                      : isActive
                      ? "bg-[#111212] text-white"
                      : "bg-[#EDEDED] text-neutral-700 group-hover:bg-neutral-200"
                  }`}
                >
                  {station.isOngoing ? t("NOW", "KINI") : station.yearTag}
                </span>

                {/* Clean Circular Node Dot */}
                <motion.div
                  animate={{ scale: isActive ? 1.25 : 1 }}
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  className={`w-4 h-4 rounded-full transition-shadow ${
                    isActive
                      ? "bg-[#00C2FF] ring-4 ring-[#00C2FF]/25"
                      : station.isOngoing
                      ? "bg-[#2FBC81] group-hover:ring-4 group-hover:ring-[#2FBC81]/20"
                      : "bg-[#111212] group-hover:bg-[#00C2FF]"
                  }`}
                />

                {/* Label */}
                <span className="mt-3 font-sans text-xs sm:text-[13px] font-semibold text-[#111212] leading-tight">
                  {station.shortLabel}
                </span>
                <span className="mt-0.5 font-sans text-[11px] text-neutral-500 leading-tight">
                  {station.shortRole}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Inspector Strip */}
      <div className="mt-5 pt-4 border-t border-neutral-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStation.anchorId}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="min-w-0 flex-1"
          >
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-sans text-sm font-bold text-[#111212]">
                {activeStation.localizedRole}
              </span>
              <span className="text-neutral-400 text-xs">·</span>
              <span className="font-mono text-xs text-neutral-600">
                {activeStation.exp.company}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="px-2 py-0.5 bg-[#F8F9FA] font-mono text-[11px] text-neutral-600 mr-1">
                {activeStation.localizedPeriod}
              </span>
              {activeStation.exp.technologies?.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-[#EDEDED] font-mono text-[11px] text-neutral-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => handleJump(activeStation.anchorId)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#111212] text-white hover:bg-[#00C2FF] hover:text-[#111212] font-mono text-xs font-semibold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
        >
          <span>{t("Jump to milestone", "Lompat ke tahap")}</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

export default function ExperienceHeroSection({ experiences = [] }: ExperienceHeroProps) {
  const { t } = useLanguage();

  return (
    <section className="relative w-full pt-12 pb-8 sm:pt-16 sm:pb-10 font-sans">
      <div className="w-full max-w-5xl mx-auto px-6 sm:px-10 space-y-10 sm:space-y-12">
        {/* 1. Left-aligned Editorial Header matching Projects & Certificates */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              style={{ fontFamily: "var(--font-caveat), cursive" }}
              className="block text-2xl sm:text-3xl text-neutral-800 font-semibold tracking-wide mb-2"
            >
              {t("learning roadmap & career journey", "peta perjalanan belajar & pengalaman")}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-flux text-[clamp(2.5rem,10.5vw,7rem)] font-black text-[#111212] leading-[0.82] tracking-[-0.03em] uppercase select-none text-left"
            >
              {t("EXPERIENCE", "PENGALAMAN")}
            </motion.h1>
          </div>

          {/* Subtle Pastel Sticky Note matching ProjectsSection */}
          <motion.div
            initial={{ opacity: 0, rotate: -4, y: 10 }}
            animate={{ opacity: 1, rotate: -2, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="max-w-[280px] bg-[#F6DCA0] px-5 py-4 text-left text-sm leading-snug text-neutral-900 shadow-[0_1px_2px_rgba(0,0,0,0.06)] shrink-0"
          >
            {t(
              "From campus study groups to full-stack internships and leading a web dev division.",
              "Dari study group kampus hingga magang full-stack dan memimpin divisi web development."
            )}
          </motion.div>
        </div>

        {/* 2. Clean Figma Selection Career Bar (Desktop/Tablet only to keep mobile direct) */}
        <div className="hidden md:block">
          <FigmaCareerBar experiences={experiences} />
        </div>
      </div>
    </section>
  );
}
