"use client";

import React, { useRef, useState } from "react";
import DraggableItem from "@/components/ui/DraggableItem";
import { useLanguage } from "@/context/LanguageContext";
import {
  Sparkles,
  RotateCcw,
  Shuffle,
  Coffee,
  GraduationCap,
  ShieldCheck,
  Bug,
  Palette,
  Zap,
  Heart,
  Star,
  Flame,
  Code2,
  Terminal,
  Database,
} from "lucide-react";

interface Sticker {
  id: string;
  title: string;
  subtitleEn: string;
  subtitleId: string;
  icon: React.ComponentType<{ className?: string }>;
  cardBg: string;
  textColor: string;
  initialRotate: number;
}

const DEFAULT_STICKERS: Sticker[] = [
  {
    id: "s1",
    title: "React & Next.js",
    subtitleEn: "App Router & Server Actions",
    subtitleId: "App Router & Server Actions",
    icon: Code2,
    cardBg: "bg-[#A0DDEF]",
    textColor: "text-[#14536D]",
    initialRotate: -2,
  },
  {
    id: "s2",
    title: "Node.js & Express",
    subtitleEn: "REST APIs & Middleware",
    subtitleId: "REST API & Middleware",
    icon: Terminal,
    cardBg: "bg-[#EBD59E]",
    textColor: "text-[#593E08]",
    initialRotate: 2.5,
  },
  {
    id: "s3",
    title: "Telkom University",
    subtitleEn: "Informatics · CCI Web Lead",
    subtitleId: "Informatika · Kadiv Web CCI",
    icon: GraduationCap,
    cardBg: "bg-[#F6DCA0]",
    textColor: "text-[#593E08]",
    initialRotate: -1.5,
  },
  {
    id: "s4",
    title: "AWS Certified AI",
    subtitleEn: "Practitioner · Bedrock & ML",
    subtitleId: "Praktisi · Bedrock & ML",
    icon: Sparkles,
    cardBg: "bg-[#A1DFC5]",
    textColor: "text-[#0D4834]",
    initialRotate: 2,
  },
  {
    id: "s5",
    title: "Cyber Security",
    subtitleEn: "Google Network Security",
    subtitleId: "Keamanan Jaringan Google",
    icon: ShieldCheck,
    cardBg: "bg-[#EFB7C9]",
    textColor: "text-[#611530]",
    initialRotate: -2.5,
  },
  {
    id: "s6",
    title: "TypeScript & JS",
    subtitleEn: "Type-Safe Web Architecture",
    subtitleId: "Arsitektur Web Type-Safe",
    icon: Code2,
    cardBg: "bg-[#A0DDEF]",
    textColor: "text-[#14536D]",
    initialRotate: 1.5,
  },
  {
    id: "s7",
    title: "Postgres & MySQL",
    subtitleEn: "Relational Data Modeling",
    subtitleId: "Pemodelan Data Relasional",
    icon: Database,
    cardBg: "bg-[#A1DFC5]",
    textColor: "text-[#0D4834]",
    initialRotate: -2,
  },
  {
    id: "s8",
    title: "Tailwind & Motion",
    subtitleEn: "Responsive UI & Springs",
    subtitleId: "UI Responsif & Animasi",
    icon: Palette,
    cardBg: "bg-[#EFB7C9]",
    textColor: "text-[#611530]",
    initialRotate: 2,
  },
];

type StampType = "star" | "zap" | "coffee" | "flame" | "bug" | "heart";

interface CustomStamp {
  id: string;
  type: StampType;
  label: string;
  color: string;
  bgColor: string;
  rotate: number;
}

function shuffleStickerRotations(items: Sticker[]): Sticker[] {
  return items.map((s) => ({
    ...s,
    initialRotate: Math.floor(Math.random() * 14) - 7,
  }));
}

function createCustomStamp(
  type: StampType,
  label: string,
  color: string,
  bgColor: string
): CustomStamp {
  return {
    id: `stamp-${Date.now()}-${Math.random()}`,
    type,
    label,
    color,
    bgColor,
    rotate: Math.floor(Math.random() * 16) - 8,
  };
}

export default function ExperienceStickers() {
  const { t } = useLanguage();
  const boardRef = useRef<HTMLDivElement>(null);
  const [stickers, setStickers] = useState<Sticker[]>(DEFAULT_STICKERS);
  const [customStamps, setCustomStamps] = useState<CustomStamp[]>([]);
  const [scatterKey, setScatterKey] = useState(0);

  const handleReset = () => {
    setStickers(DEFAULT_STICKERS);
    setCustomStamps([]);
    setScatterKey((prev) => prev + 1);
  };

  const handleScatter = () => {
    setStickers((prev) => shuffleStickerRotations(prev));
    setScatterKey((prev) => prev + 1);
  };

  const addStamp = (type: StampType, label: string, color: string, bgColor: string) => {
    const newStamp = createCustomStamp(type, label, color, bgColor);
    setCustomStamps((prev) => [...prev, newStamp]);
  };

  const stampTools: Array<{
    type: StampType;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    bgColor: string;
  }> = [
    { type: "star", label: t("Star", "Bintang"), icon: Star, color: "text-[#8A6100]", bgColor: "bg-[#FBE5A2]" },
    { type: "zap", label: t("Turbo", "Cepat"), icon: Zap, color: "text-[#14536D]", bgColor: "bg-[#A8E5FF]" },
    { type: "coffee", label: t("Coffee", "Kopi"), icon: Coffee, color: "text-[#593E08]", bgColor: "bg-[#F6DCA0]" },
    { type: "flame", label: t("Fire", "Api"), icon: Flame, color: "text-[#611530]", bgColor: "bg-[#FADBD8]" },
    { type: "bug", label: t("Bug", "Bug"), icon: Bug, color: "text-[#0D4834]", bgColor: "bg-[#A9DFBF]" },
    { type: "heart", label: t("Love", "Suka"), icon: Heart, color: "text-[#611530]", bgColor: "bg-[#EFB7C9]" },
  ];

  return (
    <section className="hidden md:block relative w-full py-10 sm:py-16 max-w-5xl mx-auto px-6 sm:px-10 select-none">
      {/* Magenta Figma Moodboard Frame matching CoreCapabilitiesSection */}
      <div
        ref={boardRef}
        className="relative bg-white border-2 border-[#E11D5A] p-6 sm:p-10 shadow-sm overflow-visible"
      >
        {/* 4 Figma Corner Handles */}
        <div className="w-2.5 h-2.5 bg-white border border-[#E11D5A] absolute -top-1.5 -left-1.5 z-20 pointer-events-none" />
        <div className="w-2.5 h-2.5 bg-white border border-[#E11D5A] absolute -top-1.5 -right-1.5 z-20 pointer-events-none" />
        <div className="w-2.5 h-2.5 bg-white border border-[#E11D5A] absolute -bottom-1.5 -left-1.5 z-20 pointer-events-none" />
        <div className="w-2.5 h-2.5 bg-white border border-[#E11D5A] absolute -bottom-1.5 -right-1.5 z-20 pointer-events-none" />

        {/* Top-Left Figma Tag */}
        <div className="absolute -top-3.5 left-4 bg-[#E11D5A] text-white font-mono text-[11px] font-black px-2.5 py-0.5 tracking-wider uppercase select-none shadow-xs">
          {t("MILESTONE BOARD", "PAPAN PENCAPAIAN")}
        </div>

        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-neutral-200">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111212]">
              {t("Milestone Sticker Pack", "Koleksi Stiker & Pencapaian")}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleScatter}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#111212] text-white hover:bg-[#E11D5A] font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{t("Shuffle", "Acak")}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#EDEDED] text-[#111212] hover:bg-neutral-200 font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t("Reset", "Reset")}</span>
            </button>
          </div>
        </div>

        {/* Stamp Palette */}
        <div className="flex flex-wrap items-center gap-2 mb-7">
          <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-wider mr-1">
            {t("Add stamp:", "Tambah cap:")}
          </span>
          {stampTools.map((tool) => {
            const ToolIcon = tool.icon;
            return (
              <button
                key={tool.label}
                type="button"
                onClick={() => addStamp(tool.type, tool.label, tool.color, tool.bgColor)}
                className={`px-3 py-1.5 ${tool.bgColor} ${tool.color} hover:opacity-85 font-mono text-xs font-semibold inline-flex items-center gap-1.5 transition-opacity cursor-pointer`}
              >
                <ToolIcon className="w-3.5 h-3.5" />
                <span>{tool.label}</span>
              </button>
            );
          })}
        </div>

        {/* Pastel Draggable Stickers Grid */}
        <div
          key={scatterKey}
          className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 min-h-[260px]"
        >
          {stickers.map((sticker) => {
            const StickerIcon = sticker.icon;
            return (
              <DraggableItem
                key={sticker.id}
                containerRef={boardRef}
                rotation={sticker.initialRotate}
                className={`relative ${sticker.cardBg} ${sticker.textColor} p-4 rounded-[2px] shadow-xs flex flex-col justify-between min-h-[120px] hover:shadow-md`}
              >
                <StickerIcon className="w-5 h-5 opacity-80 mb-3 pointer-events-none" />
                <div className="pointer-events-none">
                  <h4 className="font-sans text-sm font-bold leading-snug">
                    {sticker.title}
                  </h4>
                  <p className="font-sans text-xs opacity-80 mt-0.5 leading-snug">
                    {t(sticker.subtitleEn, sticker.subtitleId)}
                  </p>
                </div>
              </DraggableItem>
            );
          })}

          {/* Draggable Custom Stamps */}
          {customStamps.map((stamp) => {
            const StampIcon =
              stamp.type === "star"
                ? Star
                : stamp.type === "zap"
                ? Zap
                : stamp.type === "coffee"
                ? Coffee
                : stamp.type === "flame"
                ? Flame
                : stamp.type === "bug"
                ? Bug
                : Heart;

            return (
              <DraggableItem
                key={stamp.id}
                containerRef={boardRef}
                rotation={stamp.rotate}
                className={`absolute left-1/2 top-1/2 px-3 py-1.5 ${stamp.bgColor} ${stamp.color} rounded-[2px] shadow-sm flex items-center gap-1.5 z-30 hover:shadow-md`}
              >
                <StampIcon className="w-3.5 h-3.5 fill-current pointer-events-none" />
                <span className="font-mono text-xs font-bold pointer-events-none">
                  {stamp.label}
                </span>
              </DraggableItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}
