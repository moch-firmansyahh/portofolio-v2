"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import {
  PERSONAL_INFO as DEFAULT_INFO,
  PROJECTS as DEFAULT_PROJECTS,
} from "@/data/portfolioData";
import { getLocalizedProject } from "@/data/projectTranslations";
import { getProfile, getProjects } from "@/services/portfolio";
import { sanitizeImageSrc } from "@/lib/url";
import { useLanguage } from "@/context/LanguageContext";
import type { PersonalInfo } from "@/types/profile";
import type { Project } from "@/types/project";

const FALLBACK_IMAGE = "/projects/manajemen-kontrakan.png";

const FOCUS_BADGES = [
  { labelEn: "Frontend Dev", labelId: "Frontend Dev", bg: "bg-[#EDB22E] text-[#111212]" },
  { labelEn: "Prototyping", labelId: "Prototyping", bg: "bg-[#2DBE82] text-[#111212]" },
  { labelEn: "Cyber Security", labelId: "Cyber Security", bg: "bg-[#E11D5A] text-white" },
  { labelEn: "Web Design", labelId: "Desain Web", bg: "bg-[#38BDF8] text-[#111212]" },
];

interface MobileHomeSectionProps {
  initialProjects?: Project[];
  initialProfile?: PersonalInfo;
}

export default function MobileHomeSection({
  initialProjects,
  initialProfile,
}: MobileHomeSectionProps) {
  const { language, t } = useLanguage();
  const [profile, setProfile] = useState<PersonalInfo>(
    initialProfile || DEFAULT_INFO
  );
  const [projects, setProjects] = useState<Project[]>(
    (initialProjects && initialProjects.length > 0
      ? initialProjects
      : DEFAULT_PROJECTS
    ).slice(0, 3)
  );
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (initialProfile && initialProjects && initialProjects.length > 0) return;

    let active = true;
    Promise.all([getProfile(), getProjects()])
      .then(([liveProfile, liveProjects]) => {
        if (!active) return;
        if (liveProfile) setProfile(liveProfile);
        if (liveProjects && liveProjects.length > 0) {
          setProjects(liveProjects.slice(0, 3));
        }
      })
      .catch(() => {
        // Keep static defaults
      });
    return () => {
      active = false;
    };
  }, [initialProfile, initialProjects]);

  const handleCopyEmail = () => {
    const email = profile.email || DEFAULT_INFO.email;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => {
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 2000);
        })
        .catch(() => {});
    }
  };

  return (
    <div className="w-full px-5 py-8 space-y-10 font-sans">
      {/* 1. Compact Editorial Hero */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="text-neutral-600 font-medium">Bandung, ID</span>
          <span className="inline-flex items-center px-2.5 py-1 bg-[#A9DFBF]/60 text-[#0D4834] font-semibold">
            {t("Available for projects", "Tersedia untuk proyek")}
          </span>
        </div>

        {/* Cyan Figma Selection Frame */}
        <div className="relative border-2 border-[#00C2FF] bg-white p-5 pt-7 shadow-sm">
          <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -left-1.5" />
          <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -right-1.5" />
          <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -left-1.5" />
          <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -right-1.5" />

          <span className="absolute -top-3 left-4 bg-[#00C2FF] text-[#111212] font-mono text-[10px] font-black px-2 py-0.5 uppercase tracking-wider">
            Full Stack Developer
          </span>

          <h1 className="font-flux text-[clamp(30px,10.5vw,48px)] leading-[0.88] tracking-[-0.03em] text-[#111212] uppercase">
            MOCH
            <br />
            FIRMANSYAH
          </h1>
          <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
            {t(
              "Telkom University student crafting modern web apps & scalable, secure systems.",
              "Mahasiswa Universitas Telkom yang membangun aplikasi web modern & sistem yang skalabel."
            )}
          </p>
        </div>

        {/* Side-by-side thumb-friendly CTAs */}
        <div className="flex items-stretch gap-3">
          <Link
            href="/contact"
            className="flex-1 inline-flex items-stretch bg-[#111212] border-2 border-[#111212] shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all select-none"
          >
            <span className="bg-[#00C2FF] text-[#111212] font-black px-3 py-2.5 flex items-center justify-center text-xs border-r-2 border-[#111212] font-mono">
              &gt;&gt;
            </span>
            <span className="flex-1 px-3 py-2.5 font-black text-xs tracking-wider text-white uppercase flex items-center justify-center">
              {t("Contact", "Kontak")}
            </span>
          </Link>

          <Link
            href="/projects"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#EDEDED] hover:bg-neutral-200 text-[#111212] font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            <span>{t("Projects", "Proyek")}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 2. Quick Bio & Focus Strip */}
      <section className="bg-[#FBE5A2] p-5 space-y-4">
        <div className="space-y-1.5">
          <span
            style={{ fontFamily: "var(--font-caveat), cursive" }}
            className="block text-xl font-semibold text-neutral-800"
          >
            {t("about me!", "tentang saya!")}
          </span>
          <p className="text-sm text-neutral-900 leading-relaxed">
            {t(
              "I love turning complicated ideas into clean, fast, and reliable web experiences — from UI engineering to backend APIs and security.",
              "Saya senang menyederhanakan ide kompleks menjadi aplikasi web yang bersih, cepat, dan andal — dari antarmuka hingga API & keamanan."
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FOCUS_BADGES.map((badge) => (
            <span
              key={badge.labelEn}
              className={`px-2.5 py-1 text-[11px] font-mono font-bold ${badge.bg}`}
            >
              {t(badge.labelEn, badge.labelId)}
            </span>
          ))}
        </div>

        <Link
          href="/about"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#111212] underline underline-offset-4"
        >
          <span>{t("More about me", "Selengkapnya")}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

      {/* 3. Featured Projects (Clean Editorial Cards) */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-2 pb-3 border-b border-neutral-200">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 block">
              {t("Selected work", "Karya pilihan")}
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-[#111212]">
              {t("Featured Projects", "Proyek Unggulan")}
            </h2>
          </div>
          <Link
            href="/projects"
            className="font-mono text-xs font-semibold text-neutral-700 underline underline-offset-4 inline-flex items-center gap-1 shrink-0"
          >
            <span>{t("All", "Semua")}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-4">
          {projects.map((project) => {
            const localized = getLocalizedProject(project, language);
            const displayImage = imgErrors[project.id]
              ? FALLBACK_IMAGE
              : sanitizeImageSrc(project.image, FALLBACK_IMAGE);

            return (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="block bg-white border border-neutral-200 overflow-hidden active:bg-neutral-50 transition-colors"
              >
                <div className="relative aspect-[16/10] w-full bg-[#F8F9FA] overflow-hidden">
                  <Image
                    src={displayImage}
                    alt={localized.title}
                    fill
                    sizes="100vw"
                    className="object-cover"
                    unoptimized={displayImage.startsWith("http")}
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [project.id]: true }))
                    }
                  />
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-neutral-500">
                    <span className="truncate">{localized.category}</span>
                    <span>{localized.year || "2026"}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#111212] leading-snug">
                    {localized.title}
                  </h3>
                  <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                    {localized.subtitle || localized.description}
                  </p>
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-[#EDEDED] text-[#111212] font-mono text-[10px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Compact Contact Card */}
      <section className="relative border-2 border-[#00C2FF] bg-white p-5 pt-7 shadow-sm space-y-4">
        <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -left-1.5" />
        <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -right-1.5" />
        <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -left-1.5" />
        <span className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -right-1.5" />

        <span className="absolute -top-3 left-4 bg-[#00C2FF] text-[#111212] font-mono text-[10px] font-black px-2 py-0.5 uppercase tracking-wider">
          {t("GET IN TOUCH", "HUBUNGI")}
        </span>

        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-[#111212]">
            {t("Let's work together", "Mari berkolaborasi")}
          </h2>
          <p className="text-xs text-neutral-600 leading-relaxed">
            {t(
              "Open to internships, freelance web projects, and collaborations.",
              "Terbuka untuk magang, proyek freelance web, dan kolaborasi."
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="w-full px-3.5 py-2.5 bg-[#FBE5A2] text-[#111212] font-mono text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer"
        >
          <span className="truncate">{profile.email || DEFAULT_INFO.email}</span>
          {copiedEmail ? (
            <Check className="w-4 h-4 text-[#0D4834] shrink-0" />
          ) : (
            <Copy className="w-4 h-4 text-neutral-700 shrink-0" />
          )}
        </button>

        <Link
          href="/contact"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#111212] text-white font-mono text-xs font-bold uppercase tracking-wider"
        >
          <span>{t("Open Contact Page", "Buka Halaman Kontak")}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>
    </div>
  );
}
