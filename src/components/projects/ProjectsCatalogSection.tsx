"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { Project } from "@/types/project";

const FALLBACK_IMAGE = "/projects/manajemen-kontrakan.png";

interface ProjectsCatalogSectionProps {
  initialProjects: Project[];
}

export default function ProjectsCatalogSection({ initialProjects }: ProjectsCatalogSectionProps) {
  const { t } = useLanguage();
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  const getProjectDate = (project: Project) => {
    if (project.id === "voluntrip") {
      return t("15 JULY 2026", "15 JULI 2026");
    }
    if (project.id === "simgizi") {
      return t("10 AUGUST 2026", "10 AGUSTUS 2026");
    }
    if (project.id === "manajemen-kontrakan-pa-iman") {
      return t("20 MAY 2026", "20 MEI 2026");
    }
    if (project.date) return project.date.toUpperCase();
    return project.year ? `MAR 19, ${project.year}` : "MAR 19, 2026";
  };

  return (
    <section className="w-full pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-28">
      {/* 1:1 Matching Nudge Folio Container (max-w-[1800px] with 100px desktop padding) */}
      <div className="max-w-[1800px] mx-auto px-6 sm:px-10 md:px-16 lg:px-[100px]">
        {/* 1. Page Title ("PROJECTS" / "PROYEK" in Flux Variable font, 150px) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full mb-10 sm:mb-14"
        >
          <h1 className="font-flux text-6xl sm:text-7xl md:text-8xl lg:text-[120px] xl:text-[150px] font-black text-[#111212] leading-[0.8] tracking-[-0.025em] uppercase select-none text-left">
            {t("PROJECTS", "PROYEK")}
          </h1>
        </motion.div>

        {/* 2. Two-Column Card Grid (1:1 with Nudge Folio Case Studies Grid, gap: 56px) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14">
          {initialProjects.map((project, index) => {
            const displayImage = imgErrors[project.id]
              ? FALLBACK_IMAGE
              : project.image || FALLBACK_IMAGE;

            const displayDate = getProjectDate(project);

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <Link
                  href={`/projects/${project.id}`}
                  className="group flex flex-col items-center w-full cursor-pointer select-none"
                >
                  {/* Folder Tab Visual (1:1 with Nudge Folio "Folder" component) */}
                  <div className="flex flex-col w-full">
                    {/* Top Folder Tab with Circle Dot, Date & Curving Notch */}
                    <div className="flex items-end w-fit">
                      {/* Left: Tab with Date (h-[72px], exact 1:1 dimensions) */}
                      <div className="bg-[#EDEDED] group-hover:bg-[#111212] transition-colors duration-300 ease-out h-[64px] sm:h-[72px] px-5 sm:px-6 flex items-center gap-4 shrink-0">
                        {/* Circle Dot (12px, bg-[#111212] -> bg-white on hover) */}
                        <div className="w-3 h-3 rounded-full bg-[#111212] group-hover:bg-white transition-colors duration-300 ease-out shrink-0" />
                        {/* Date in DM Mono (16px, text-[#111212] -> text-white on hover) */}
                        <span className="font-mono text-sm sm:text-base font-medium text-[#111212] group-hover:text-white transition-colors duration-300 ease-out tracking-[-0.48px] uppercase">
                          {displayDate}
                        </span>
                      </div>

                      {/* Right: Signature Nudge Folio Curving Notch (80px x 72px) */}
                      <svg
                        viewBox="0 0 80 72"
                        className="w-[70px] h-[64px] sm:w-[80px] sm:h-[72px] fill-[#EDEDED] group-hover:fill-[#111212] transition-colors duration-300 ease-out shrink-0 block"
                        preserveAspectRatio="none"
                      >
                        <path d="M 0 0 L 35.776 36 L 61.118 63 L 62.618 64.341 C 67.456 68.669 73.542 71.35 80 72 L 80 72 L 0 72 Z" />
                      </svg>
                    </div>

                    {/* Main Folder Body with Image Padding (1:1 exact ratio from Nudge Folio 1.67:1 / 5:3) */}
                    <div className="bg-[#EDEDED] group-hover:bg-[#111212] transition-colors duration-300 ease-out p-4 w-full">
                      <div
                        className="relative aspect-[5/3] w-full overflow-hidden bg-neutral-200"
                        style={{ aspectRatio: "5 / 3" }}
                      >
                        <Image
                          src={displayImage}
                          alt={project.title}
                          fill
                          unoptimized
                          onError={() => handleImageError(project.id)}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300 ease-out"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Text Below Folder (1:1 with Nudge Folio: Center Aligned, 40px Title & 16px Description) */}
                  <div className="flex flex-col items-center text-center gap-1.5 sm:gap-2 mt-6 w-full px-2">
                    <h4 className="font-sans text-2xl sm:text-3xl md:text-[40px] font-medium text-[#111212] leading-[1.2] md:leading-[48px] tracking-[-1.2px] text-center">
                      {project.title}
                    </h4>
                    <p className="font-sans text-sm sm:text-base text-[#111212] font-normal leading-[22.4px] text-center max-w-[340px] sm:max-w-[420px]">
                      {project.subtitle || project.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
