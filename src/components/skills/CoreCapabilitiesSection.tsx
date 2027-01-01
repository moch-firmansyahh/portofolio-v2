"use client";

import React, { useRef } from "react";
import DraggableItem from "@/components/ui/DraggableItem";
import { ModularSubheading } from "@/components/ui/ModularTypography";
import { useLanguage } from "@/context/LanguageContext";

type QuadrantColor = "green" | "blue" | "yellow" | "pink";

interface CapabilityTag {
  label: string;
  rotation: number;
  left: string;
  top: string;
}

interface QuadrantData {
  key: string;
  title: string;
  color: QuadrantColor;
  tags: CapabilityTag[];
}

function QuadrantFolderBadge({
  label,
  color,
}: {
  label: string;
  color: QuadrantColor;
}) {
  const colorMap: Record<QuadrantColor, string> = {
    green: "bg-[#2FBC81] text-white",
    blue: "bg-[#36C5F0] text-white",
    yellow: "bg-[#ECB22E] text-white",
    pink: "bg-[#E01E5A] text-white",
  };

  return (
    <div
      style={{
        clipPath: "polygon(0 0, 20px 0, 26px 7px, 100% 7px, 100% 100%, 0 100%)",
      }}
      className={`inline-flex items-center px-3.5 pt-3 pb-2 ${colorMap[color]} select-none shadow-xs`}
    >
      <span className="font-mono text-xs sm:text-[13px] font-black tracking-wider uppercase">
        {label}
      </span>
    </div>
  );
}

const THEME_MAP: Record<QuadrantColor, string> = {
  green: "bg-[#A1DFC5] text-[#0D4834] hover:bg-[#8BD7B5]",
  blue: "bg-[#A0DDEF] text-[#14536D] hover:bg-[#89D5EB]",
  yellow: "bg-[#EBD59E] text-[#593E08] hover:bg-[#E5CB8C]",
  pink: "bg-[#EFB7C9] text-[#611530] hover:bg-[#ECA8BD]",
};

function DraggableSkillTag({
  label,
  color,
  rotation,
  style,
  containerRef,
}: {
  label: string;
  color: QuadrantColor;
  rotation: number;
  style?: React.CSSProperties;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <DraggableItem
      containerRef={containerRef}
      rotation={rotation}
      style={style}
      className={`absolute px-4 py-2 xl:px-5 xl:py-2.5 rounded-[2px] text-xs xl:text-[14px] font-medium shadow-xs transition-colors ${THEME_MAP[color]}`}
    >
      <span className="pointer-events-none whitespace-nowrap leading-none">{label}</span>
    </DraggableItem>
  );
}

export default function CoreCapabilitiesSection() {
  const { t } = useLanguage();
  const q1Ref = useRef<HTMLDivElement>(null);
  const q2Ref = useRef<HTMLDivElement>(null);
  const q3Ref = useRef<HTMLDivElement>(null);
  const q4Ref = useRef<HTMLDivElement>(null);

  const refs = [q1Ref, q2Ref, q3Ref, q4Ref];

  const quadrants: QuadrantData[] = [
    {
      key: "frontend",
      title: t("FRONT-END & CODE", "FRONT-END & KODE"),
      color: "green",
      tags: [
        { label: "React & Next.js", rotation: -2.5, left: "10%", top: "32%" },
        { label: "TypeScript & JavaScript", rotation: 1.5, left: "22%", top: "54%" },
        { label: "Tailwind CSS & UI Systems", rotation: 3, left: "48%", top: "20%" },
        { label: "Python, C++ & Go", rotation: -1.5, left: "44%", top: "72%" },
        { label: "Framer Motion", rotation: 4, left: "62%", top: "42%" },
        { label: "PWA & WebSocket", rotation: -2, left: "12%", top: "78%" },
      ],
    },
    {
      key: "backend",
      title: t("BACK-END & AI", "BACK-END & AI"),
      color: "blue",
      tags: [
        { label: "REST API & Middleware", rotation: 2, left: "12%", top: "30%" },
        { label: "Node.js & Express.js", rotation: -2, left: "16%", top: "60%" },
        { label: "Spring Boot & Java", rotation: -3, left: "50%", top: "20%" },
        { label: "Laravel & PHP", rotation: 3, left: "60%", top: "40%" },
        { label: "Gemini API & Fail-Safe", rotation: -1.5, left: "52%", top: "68%" },
        { label: "Supabase Engine", rotation: 2, left: "28%", top: "80%" },
      ],
    },
    {
      key: "data",
      title: t("DATA & SECURITY", "DATA & KEAMANAN"),
      color: "yellow",
      tags: [
        { label: "PostgreSQL & MySQL", rotation: 1, left: "12%", top: "32%" },
        { label: t("Prisma ORM & Relations", "Prisma ORM & Relasi"), rotation: -2, left: "14%", top: "62%" },
        { label: "JWT & OAuth 2.0", rotation: 3, left: "52%", top: "20%" },
        { label: "RBAC Access Control", rotation: -3, left: "58%", top: "70%" },
        { label: "SQLi Prevention & Hashing", rotation: 2, left: "46%", top: "46%" },
        { label: "Google Network Security", rotation: -1, left: "14%", top: "80%" },
      ],
    },
    {
      key: "tools",
      title: t("TOOLS & SOFT SKILLS", "ALAT & SOFT SKILLS"),
      color: "pink",
      tags: [
        { label: "Git & GitHub Flow", rotation: -2, left: "14%", top: "32%" },
        { label: "Docker Containers", rotation: 2, left: "16%", top: "62%" },
        { label: "Vercel Deployments", rotation: -1, left: "52%", top: "22%" },
        { label: "Postman & Wireshark", rotation: 2, left: "58%", top: "48%" },
        { label: t("Technical Problem Solving", "Pemecahan Masalah Teknis"), rotation: -2, left: "42%", top: "74%" },
        { label: t("Team Leadership (CCI)", "Kepemimpinan Tim (CCI)"), rotation: 3, left: "10%", top: "80%" },
      ],
    },
  ];

  return (
    <section className="w-full bg-white bg-blueprint-grid relative flex flex-col items-center pt-16 sm:pt-24 pb-20 sm:pb-32 overflow-hidden border-t border-neutral-300">
      {/* Title Header: CORE CAPABILITIES */}
      <div className="flex flex-col items-center mb-10 sm:mb-14 select-none z-10 px-4">
        <ModularSubheading
          line1={t("CORE", "KEMAMPUAN")}
          line2={t("CAPABILITIES", "UTAMA")}
        />
      </div>

      {/* Mobile & Tablet (< lg): Clean Stacked Grid (zero overlap) */}
      <div className="lg:hidden w-full max-w-4xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {quadrants.map((q) => (
          <div
            key={q.key}
            className="bg-white border border-neutral-200 p-5 sm:p-6 flex flex-col gap-5 shadow-xs"
          >
            <div>
              <QuadrantFolderBadge label={q.title} color={q.color} />
            </div>
            <div className="flex flex-wrap gap-2">
              {q.tags.map((tag) => (
                <span
                  key={tag.label}
                  className={`px-3 py-1.5 rounded-[2px] text-xs font-medium ${THEME_MAP[q.color]}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop (lg+): Interactive 4-Quadrant Coordinate Canvas */}
      <div className="hidden lg:block w-full h-[900px] xl:h-[1000px] relative">
        <div className="absolute top-1/2 left-0 w-full h-[1.5px] bg-[#171717] z-10 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1.5px] h-full bg-[#171717] z-10 pointer-events-none" />

        {quadrants.map((q, idx) => {
          const posClass =
            idx === 0
              ? "top-0 left-0"
              : idx === 1
              ? "top-0 right-0"
              : idx === 2
              ? "bottom-0 left-0"
              : "bottom-0 right-0";

          return (
            <div key={q.key} className={`absolute ${posClass} w-1/2 h-1/2 p-6 xl:p-8`}>
              <div ref={refs[idx]} className="relative w-full h-full">
                <div className="absolute top-2 left-2 z-20 pointer-events-none">
                  <QuadrantFolderBadge label={q.title} color={q.color} />
                </div>

                {q.tags.map((tag) => (
                  <DraggableSkillTag
                    key={tag.label}
                    label={tag.label}
                    color={q.color}
                    rotation={tag.rotation}
                    style={{ left: tag.left, top: tag.top }}
                    containerRef={refs[idx]}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
