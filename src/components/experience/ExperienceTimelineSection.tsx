"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { ExperienceItem } from "@/types/experience";
import {
  MapPin,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Terminal,
  Code2,
  Server,
  Globe,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

function isWorkExperience(exp: ExperienceItem): boolean {
  const c = (exp.company || "").toLowerCase();
  const r = (exp.role || "").toLowerCase();
  return (
    c.includes("reacteev") ||
    c.includes("telkomsel") ||
    c.includes("virtuship") ||
    r.includes("intern") ||
    Boolean(exp.type && exp.type.toLowerCase() === "work")
  );
}

export function getExperienceAnchorId(exp: ExperienceItem, fallbackIndex?: number): string {
  const raw = `${exp.company || ""}-${exp.role || ""}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `exp-${raw || (fallbackIndex !== undefined ? String(fallbackIndex) : "item")}`;
}

interface ExperienceTimelineProps {
  initialExperiences: ExperienceItem[];
}

const SECRET_DEV_LOGS: Record<
  string,
  { en: string; id: string; moodEn: string; moodId: string; techTrophy: string }
> = {
  Reacteev: {
    en: "Working as Full Stack Developer Intern at Reacteev! Designing and shipping responsive frontend components while integrating performant REST APIs. Experiencing firsthand how production features scale in a fast-paced environment.",
    id: "Pengalaman nyata sebagai Full Stack Developer Intern di Reacteev! Merancang dan merilis antarmuka front-end responsif terintegrasi dengan REST API handal. Belajar langsung bagaimana fitur skala produksi dirawat secara profesional.",
    moodEn: "Production Velocity",
    moodId: "Kecepatan Produksi",
    techTrophy: "Next.js · Express · REST API",
  },
  "Telkomsel (Virtuship)": {
    en: "Exploring enterprise IT from end to end through Telkomsel by Virtuship! Tackling real-case industry studies across software development, infrastructure & security, and IT governance with direct feedback from practitioners.",
    id: "Mengeksplorasi dunia IT enterprise secara menyeluruh lewat Telkomsel by Virtuship! Mengerjakan studi kasus industri nyata seputar pengembangan perangkat lunak, infrastruktur & keamanan, hingga tata kelola IT dengan masukan langsung dari praktisi.",
    moodEn: "Enterprise IT Track",
    moodId: "Jalur IT Enterprise",
    techTrophy: "App Dev · Security · Governance",
  },
  "CCI UNITEL Universitas Telkom - Kepala Divisi": {
    en: "Stepping up to lead the Web Development Division at CCI Telkom University! Guiding members, structuring modern web roadmaps, and mentoring projects. True leadership is about empowering peers to level up together!",
    id: "Memimpin divisi Web Development di CCI UNITEL Telkom University! Mengoordinasikan anggota divisi, menyusun kurikulum belajar web modern, dan menggerakkan proyek kolaboratif untuk berkembang bersama!",
    moodEn: "Leadership & Mentorship",
    moodId: "Kepemimpinan & Mentoring",
    techTrophy: "Curriculum · Direction",
  },
  "CCI UNITEL Universitas Telkom": {
    en: "Deep dived into Next.js Server Components and reactive architecture until dawn with the team! Debated state hydration vs SSR while sipping hot coffee. Most valuable takeaway: building clean, user-centric interfaces.",
    id: "Begadang ngulik Next.js Server Components dan arsitektur web bareng tim! Debat sehat soal hidrasi state vs SSR sambil ngopi hitam. Pelajaran paling berharga: paham analisis sistem dari perspektif real user.",
    moodEn: "Deep Focus",
    moodId: "Fokus Mendalam",
    techTrophy: "Next.js · React · State",
  },
  "Central Computer Improvement Telkom University": {
    en: "Deep dived into Next.js Server Components and reactive architecture until dawn with the team! Debated state hydration vs SSR while sipping hot coffee. Most valuable takeaway: building clean, user-centric interfaces.",
    id: "Begadang ngulik Next.js Server Components dan arsitektur web bareng tim! Debat sehat soal hidrasi state vs SSR sambil ngopi hitam. Pelajaran paling berharga: paham analisis sistem dari perspektif real user.",
    moodEn: "Deep Focus",
    moodId: "Fokus Mendalam",
    techTrophy: "Next.js · React · State",
  },
  "CPS Laboratory Universitas Telkom": {
    en: "First time deploying a full REST API Express + MySQL to cloud infrastructure. Panicked when hitting port permission and CORS errors, but fixing it felt like discovering gold. Learned the true power of middleware!",
    id: "Pertama kali deploy REST API Express + MySQL ke cloud infrastructure. Sempat deg-degan pas kena error CORS dan izin port database, tapi pas berhasil connect ke React rasanya kaya nemu harta karun!",
    moodEn: "Cloud & Database",
    moodId: "Cloud & Basis Data",
    techTrophy: "Express 5 · MySQL Cloud",
  },
  "Cyber Physical System Laboratory": {
    en: "First time deploying a full REST API Express + MySQL to cloud infrastructure. Panicked when hitting port permission and CORS errors, but fixing it felt like discovering gold. Learned the true power of middleware!",
    id: "Pertama kali deploy REST API Express + MySQL ke cloud infrastructure. Sempat deg-degan pas kena error CORS dan izin port database, tapi pas berhasil connect ke React rasanya kaya nemu harta karun!",
    moodEn: "Cloud & Database",
    moodId: "Cloud & Basis Data",
    techTrophy: "Express 5 · MySQL Cloud",
  },
  "GDGoC Universitas Telkom": {
    en: "The genesis of the web obsession! Transitioned from basic HTML/CSS to reactive thinking, component-driven UI with Tailwind, and modern JavaScript standards. Met amazing peers who share the same web engineering passion.",
    id: "Titik awal kecintaan pada Frontend! Dari yang tadinya cuma nulis HTML/CSS statis, di sini kebuka dunia reactive components, Tailwind styling, dan JavaScript modern bersama teman sefrekuensi.",
    moodEn: "Foundational Spark",
    moodId: "Titik Awal",
    techTrophy: "Modern JS · Components",
  },
  "GDGoC Telkom University Bandung": {
    en: "The genesis of the web obsession! Transitioned from basic HTML/CSS to reactive thinking, component-driven UI with Tailwind, and modern JavaScript standards. Met amazing peers who share the same web engineering passion.",
    id: "Titik awal kecintaan pada Frontend! Dari yang tadinya cuma nulis HTML/CSS statis, di sini kebuka dunia reactive components, Tailwind styling, dan JavaScript modern bersama teman sefrekuensi.",
    moodEn: "Foundational Spark",
    moodId: "Titik Awal",
    techTrophy: "Modern JS · Components",
  },
};

const MILESTONE_HIGHLIGHTS: Record<string, { en: string[]; id: string[] }> = {
  Reacteev: {
    en: [
      "Engineered responsive front-end interfaces integrated with backend REST APIs",
      "Designed and maintained resilient server-side services powering core app workflows",
      "Participated in production code reviews, testing, and modern deployment cycles",
    ],
    id: [
      "Merancang dan mengembangkan antarmuka front-end responsif terintegrasi API",
      "Membangun dan memelihara layanan back-end beserta REST API pendukung fitur",
      "Berpartisipasi dalam review kode produksi, pengujian sistem, dan siklus rilis modern",
    ],
  },
  "Telkomsel (Virtuship)": {
    en: [
      "Participating in Telkomsel by Virtuship, a project-based virtual internship program in Information Technology, with mentor guidance.",
      "Learning three IT Professional roles: Application & Software Development, IT Infrastructure & Security, and IT Infrastructure & Governance.",
      "Working on real-case industry studies and receiving feedback from practitioners.",
    ],
    id: [
      "Mengikuti program magang virtual berbasis proyek Telkomsel by Virtuship di bidang Information Technology dengan bimbingan mentor.",
      "Mempelajari tiga peran IT Professional: Application & Software Development, IT Infrastructure & Security, dan IT Infrastructure & Governance.",
      "Mengerjakan studi kasus nyata industri dan menerima umpan balik langsung dari praktisi.",
    ],
  },
  "CCI UNITEL Universitas Telkom - Kepala Divisi": {
    en: [
      "Led the Web Development Division, coordinating members, projects, and learning agendas",
      "Drove cross-division collaboration to ensure system integration and code quality standards",
      "Mentored peers through hands-on technical workshops and structured web roadmaps",
    ],
    id: [
      "Memimpin divisi Web Development, mengoordinasikan anggota, proyek, dan program belajar web",
      "Mendorong kolaborasi lintas divisi untuk menjaga standar kualitas dan integrasi sistem",
      "Mementori anggota divisi melalui workshop teknis intensif dan kurikulum terarah",
    ],
  },
  "CCI UNITEL Universitas Telkom": {
    en: [
      "Mastered React, Next.js, and modern component-driven architectures",
      "Engineered complex client-side state management and responsive interfaces",
      "Collaborated cross-functionally with UI/UX designers and back-end engineers",
    ],
    id: [
      "Mengembangkan antarmuka interaktif responsif menggunakan HTML, CSS, JavaScript, dan React",
      "Berkolaborasi lintas fungsi dengan UI/UX designer dan back-end developer",
      "Menerapkan responsive design dan state management modern pada aplikasi web",
    ],
  },
  "Central Computer Improvement Telkom University": {
    en: [
      "Mastered React, Next.js, and modern component-driven architectures",
      "Engineered complex client-side state management and responsive interfaces",
      "Collaborated cross-functionally with UI/UX designers and back-end engineers",
    ],
    id: [
      "Mengembangkan antarmuka interaktif responsif menggunakan HTML, CSS, JavaScript, dan React",
      "Berkolaborasi lintas fungsi dengan UI/UX designer dan back-end developer",
      "Menerapkan responsive design dan state management modern pada aplikasi web",
    ],
  },
  "CPS Laboratory Universitas Telkom": {
    en: [
      "Full-stack web application development bridging frontend UI with server databases",
      "Engineered RESTful APIs with Node.js & Express.js connected to MySQL",
      "Practiced end-to-end fullstack workflow from database modeling to UI integration",
    ],
    id: [
      "Eksplorasi full-stack web: menjembatani front-end interaktif dengan database server",
      "Membangun arsitektur server-side & REST API fungsional dengan Node.js, Express, dan MySQL",
      "Mempraktikkan alur kerja full-stack mulai dari perancangan database hingga antarmuka",
    ],
  },
  "Cyber Physical System Laboratory": {
    en: [
      "Full-stack web application development bridging frontend UI with server databases",
      "Engineered RESTful APIs with Node.js & Express.js connected to MySQL",
      "Practiced end-to-end fullstack workflow from database modeling to UI integration",
    ],
    id: [
      "Eksplorasi full-stack web: menjembatani front-end interaktif dengan database server",
      "Membangun arsitektur server-side & REST API fungsional dengan Node.js, Express, dan MySQL",
      "Mempraktikkan alur kerja full-stack mulai dari perancangan database hingga antarmuka",
    ],
  },
  "GDGoC Universitas Telkom": {
    en: [
      "Deepened foundational modern web standards & responsive layouts",
      "Collaborated in developer group study sessions, workshops, and project showcases",
      "Explored cutting-edge frontend engineering practices with campus peers",
    ],
    id: [
      "Memperdalam fondasi pengembangan web modern dan standar antarmuka responsif",
      "Berpartisipasi aktif dalam sesi belajar kelompok, diskusi teknis, dan proyek kolaboratif",
      "Mengeksplorasi praktik rekayasa front-end terkini bersama komunitas kampus",
    ],
  },
  "GDGoC Telkom University Bandung": {
    en: [
      "Deepened foundational modern web standards & responsive layouts",
      "Collaborated in developer group study sessions, workshops, and project showcases",
      "Explored cutting-edge frontend engineering practices with campus peers",
    ],
    id: [
      "Memperdalam fondasi pengembangan web modern dan standar antarmuka responsif",
      "Berpartisipasi aktif dalam sesi belajar kelompok, diskusi teknis, dan proyek kolaboratif",
      "Mengeksplorasi praktik rekayasa front-end terkini bersama komunitas kampus",
    ],
  },
};

export default function ExperienceTimelineSection({
  initialExperiences,
}: ExperienceTimelineProps) {
  const { language, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const [expandedLogs, setExpandedLogs] = useState<Record<string, boolean>>({});
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleJumpTo = (e: Event) => {
      const customEvent = e as CustomEvent<{ anchorId?: string }>;
      const anchorId = customEvent.detail?.anchorId;
      if (!anchorId) return;

      setActiveFilter("ALL");
      setHighlightedId(anchorId);

      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);

      scrollTimerRef.current = window.setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 120;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }, 90);

      highlightTimerRef.current = window.setTimeout(() => {
        setHighlightedId((prev) => (prev === anchorId ? null : prev));
      }, 1800);
    };

    window.addEventListener("experience-jump-to", handleJumpTo);
    return () => {
      window.removeEventListener("experience-jump-to", handleJumpTo);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const workCount = useMemo(
    () => initialExperiences.filter(isWorkExperience).length,
    [initialExperiences]
  );

  const campusCount = useMemo(
    () => initialExperiences.filter((e) => !isWorkExperience(e)).length,
    [initialExperiences]
  );

  const filteredExperiences = useMemo(() => {
    if (activeFilter === "ALL") return initialExperiences;
    if (activeFilter === "WORK") {
      return initialExperiences.filter(isWorkExperience);
    }
    return initialExperiences.filter((e) => !isWorkExperience(e));
  }, [initialExperiences, activeFilter]);

  const toggleLog = (key: string) => {
    setExpandedLogs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filterTabs = [
    { key: "ALL", labelEn: "All", labelId: "Semua", count: initialExperiences.length },
    { key: "WORK", labelEn: "Work & Intern", labelId: "Magang & Kerja", count: workCount },
    { key: "CAMPUS", labelEn: "Campus", labelId: "Kampus", count: campusCount },
  ];

  const getCompanyVisual = (company: string, role?: string) => {
    const c = company.toLowerCase();
    const r = (role || "").toLowerCase();
    if (c.includes("reacteev")) return { Icon: Terminal, bg: "bg-[#A8E5FF]", text: "text-[#0C4A6E]" };
    if (c.includes("telkomsel") || c.includes("virtuship"))
      return { Icon: ShieldCheck, bg: "bg-[#FECDD3]", text: "text-[#881337]" };
    if (r.includes("kepala") || r.includes("lead") || r.includes("head"))
      return { Icon: Sparkles, bg: "bg-[#FEF08A]", text: "text-[#713F12]" };
    if (c.includes("central computer") || c.includes("cci"))
      return { Icon: Code2, bg: "bg-[#A4E5F8]", text: "text-[#14536D]" };
    if (c.includes("laboratory") || c.includes("cps"))
      return { Icon: Server, bg: "bg-[#FBE5A2]", text: "text-[#593E08]" };
    return { Icon: Globe, bg: "bg-[#A9DFBF]", text: "text-[#0D4834]" };
  };

  const getLocalizedExperienceData = (exp: ExperienceItem) => {
    const c = exp.company.toLowerCase();
    const r = exp.role.toLowerCase();

    let role = exp.role;
    let period = exp.period;
    let description = exp.description;
    let ongoing = false;

    if (c.includes("reacteev")) {
      role = t("Full Stack Developer Intern", "Magang Full Stack Developer");
      period = t("Nov 2026 – Present", "Nov 2026 – Sekarang");
      ongoing = true;
      description = t(
        "Assisting in designing, developing, and maintaining scalable web applications and REST APIs as a Full Stack Developer Intern. Engineering responsive front-end interfaces integrated with APIs and services, and building resilient back-end REST endpoints.",
        "Membantu merancang, mengembangkan, dan memelihara aplikasi web serta API sebagai Full Stack Developer Intern. Mengembangkan antarmuka front-end aplikasi web yang responsif dan terintegrasi dengan API, serta membangun dan memelihara layanan back-end beserta REST API untuk mendukung fitur aplikasi."
      );
    } else if (c.includes("telkomsel") || c.includes("virtuship")) {
      role = t("Virtual Intern, Information Technology", "Virtual Intern, Teknologi Informasi");
      period = t("Nov 2026 – Present", "Nov 2026 – Sekarang");
      ongoing = true;
      description = t(
        "Participating in Telkomsel by Virtuship, a project-based virtual internship program in Information Technology with mentor guidance, covering software development, infrastructure & security, and IT governance through real-case industry studies.",
        "Mengikuti program magang virtual berbasis proyek Telkomsel by Virtuship di bidang Information Technology dengan bimbingan mentor, mencakup pengembangan perangkat lunak, infrastruktur & keamanan, serta tata kelola IT melalui studi kasus nyata industri."
      );
    } else if (r.includes("kepala") || r.includes("head") || r.includes("lead")) {
      role = t("Head of Web Development Division", "Kepala Divisi Web Development");
      period = t("Nov 2026 – Present", "Nov 2026 – Sekarang");
      ongoing = true;
      description = t(
        "Leading the Web Development division, coordinating members, projects, and structured web learning curricula. Driving cross-division collaboration to uphold software architecture quality and team growth.",
        "Memimpin divisi Web Development dan mengoordinasikan anggota, proyek, serta program belajar web. Mendorong kolaborasi lintas divisi untuk menjaga kualitas dan integrasi hasil pengembangan, serta menyusun agenda sesi belajar dan memantau perkembangan anggota divisi."
      );
    } else if (c.includes("central computer") || c.includes("cci")) {
      role = t("Front-End Web Developer Study Group", "Study Group Front-End Web Developer");
      period = "Feb 2026 – Nov 2026";
      description = t(
        "Developed interactive, responsive web user interfaces using HTML, CSS, JavaScript, and React. Collaborated closely with cross-functional peers including UI/UX designers and back-end engineers.",
        "Mengembangkan dan memelihara antarmuka pengguna interaktif untuk berbagai aplikasi web menggunakan HTML, CSS, JavaScript, dan React. Berkolaborasi dengan rekan lintas fungsi, termasuk UI/UX designer dan back-end developer, untuk memastikan integrasi sistem yang lancar."
      );
    } else if (c.includes("laboratory") || c.includes("cps")) {
      role = t("Full Stack Web Developer Study Group", "Study Group Full Stack Web Developer");
      period = t("Nov 2025 – Dec 2025", "Nov 2025 – Des 2025");
      description = t(
        "Explored end-to-end full-stack web development, bridging frontend interactive interfaces with relational databases, REST APIs with Express.js, MySQL, and cloud deployments.",
        "Mengeksplorasi dan menerapkan konsep pengembangan web full-stack, menjembatani antarmuka front-end interaktif dengan sistem database back-end menggunakan Node.js, Express.js, dan MySQL."
      );
    } else if (c.includes("gdg")) {
      role = t("Web Developer Study Group", "Study Group Web Developer");
      period = "Nov 2024 – Jun 2025";
      description = t(
        "Active member of the Web Development Study Group at Google Developer Groups on Campus (GDGoC). Participated in hands-on workshops, peer study sessions, and modern web design practice.",
        "Berperan aktif sebagai anggota Web Development Study Group di Google Developer Groups on Campus (GDGoC). Berpartisipasi dalam sesi belajar kelompok, diskusi teknis, dan proyek kolaboratif."
      );
    }

    return { role, period, description, ongoing };
  };

  return (
    <section className="relative w-full py-8 sm:py-12 max-w-5xl mx-auto px-6 sm:px-10">
      {/* Clean Editorial Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8 select-none">
        <div className="flex flex-wrap items-center gap-2">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.key;
            const label = language === "ID" ? tab.labelId : tab.labelEn;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveFilter(tab.key);
                }}
                className={`px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-2 ${
                  isActive
                    ? "bg-[#111212] text-white"
                    : "bg-[#EDEDED] text-[#111212] hover:bg-neutral-200"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 ${
                    isActive ? "bg-white/20 text-white" : "bg-white/80 text-neutral-600"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <span
          style={{ fontFamily: "var(--font-caveat), cursive" }}
          className="text-xl text-neutral-600 hidden sm:inline"
        >
          {t("newest first ↓", "terbaru di atas ↓")}
        </span>
      </div>

      {/* Cyan Figma Selection Frame matching /about WorkSection */}
      <div className="relative w-full border-2 border-[#00C2FF] bg-white p-6 sm:p-10 md:p-12 shadow-sm">
        {/* 4 Figma Corner Handles */}
        <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -left-1.5 z-20 pointer-events-none" />
        <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -right-1.5 z-20 pointer-events-none" />
        <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -left-1.5 z-20 pointer-events-none" />
        <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -right-1.5 z-20 pointer-events-none" />

        {/* Top-Left Figma Tag */}
        <div className="absolute -top-3.5 left-4 bg-[#00C2FF] text-[#111212] font-mono text-[11px] font-black px-2.5 py-0.5 tracking-wider uppercase select-none shadow-xs">
          {t("TIMELINE", "LINIMASA")}
        </div>

        {/* Timeline List */}
        <div className="divide-y divide-neutral-200">
          {filteredExperiences.map((exp, index) => {
              const logKey =
                exp.role.toLowerCase().includes("kepala") || exp.role.toLowerCase().includes("head")
                  ? "CCI UNITEL Universitas Telkom - Kepala Divisi"
                  : exp.company;

              const secretLog =
                SECRET_DEV_LOGS[logKey] ||
                SECRET_DEV_LOGS[exp.company] || {
                  en: "Continuously exploring cutting-edge web architecture, learning alongside peers, and pushing code quality forward.",
                  id: "Terus mengulik arsitektur web modern, belajar bareng rekan sejawat, dan meningkatkan kualitas kode.",
                  moodEn: "Leveling Up",
                  moodId: "Terus Berkembang",
                  techTrophy: exp.technologies?.[0] || "Engineering",
                };

              const milestones =
                MILESTONE_HIGHLIGHTS[logKey] ||
                MILESTONE_HIGHLIGHTS[exp.company] || {
                  en: [
                    "Active participation in core study group modules",
                    "Hands-on web engineering and architecture practice",
                    "Collaborative code reviews and group projects",
                  ],
                  id: [
                    "Partisipasi aktif dalam modul kurikulum studi kelompok",
                    "Praktik langsung rekayasa web dan arsitektur perangkat lunak",
                    "Review kode kolaboratif dan proyek kelompok terapan",
                  ],
                };

              const entryKey = exp.id || `${exp.company}-${index}`;
              const isLogOpen = !!expandedLogs[entryKey];
              const visual = getCompanyVisual(exp.company, exp.role);
              const CompanyIcon = visual.Icon;
              const localized = getLocalizedExperienceData(exp);
              const anchorId = getExperienceAnchorId(exp, index);
              const isHighlighted = highlightedId === anchorId;

              return (
                <article
                  key={entryKey}
                  id={anchorId}
                  className={`py-8 first:pt-2 last:pb-2 scroll-mt-32 transition-colors duration-300 ${
                    isHighlighted ? "bg-[#A8E5FF]/20 border-l-4 border-[#00C2FF] pl-4 -ml-4 pr-3" : ""
                  }`}
                >
                  {/* Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-lg ${visual.bg} ${visual.text} flex items-center justify-center shrink-0 mt-0.5`}
                      >
                        <CompanyIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111212] leading-snug">
                          {exp.company}
                        </h3>
                        <p className="font-mono text-xs sm:text-[13px] font-medium text-neutral-600 mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span>{localized.role}</span>
                          <span className="text-neutral-300">•</span>
                          <span className="inline-flex items-center gap-1 text-neutral-500">
                            <MapPin className="w-3 h-3" />
                            {exp.location.trim().toLowerCase() === "indonesia"
                              ? "Indonesia"
                              : `${exp.location.split(",")[0]}, ID`}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Period Badge */}
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-xs font-semibold tracking-wide shrink-0 w-fit ${
                        localized.ongoing
                          ? "bg-[#A5F3FC] text-[#111212]"
                          : "bg-[#F3F4F6] text-neutral-700"
                      }`}
                    >
                      {localized.period}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-sm sm:text-[15px] text-neutral-700 leading-relaxed max-w-3xl mb-4">
                    {localized.description}
                  </p>

                  {/* Key Highlights */}
                  <ul className="space-y-1.5 mb-5 max-w-3xl">
                    {(language === "ID" ? milestones.id : milestones.en).map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 text-sm text-neutral-700 leading-snug"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2FBC81] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Footer: Tech Chips + Behind the Scenes Toggle */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies?.map((tech, tIdx) => (
                        <span
                          key={`${tech}-${tIdx}`}
                          className="px-2.5 py-1 bg-[#F8F9FA] text-neutral-800 font-mono text-[11px] font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleLog(entryKey)}
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-neutral-700 hover:text-[#111212] underline underline-offset-4 cursor-pointer shrink-0"
                    >
                      <span>
                        {isLogOpen
                          ? t("Hide notes", "Tutup catatan")
                          : t("Behind the scenes", "Catatan dapur")}
                      </span>
                      {isLogOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Flat Pastel Sticky Note Drawer */}
                  <AnimatePresence>
                    {isLogOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: "auto", marginTop: 18 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.28, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="bg-[#FEF08A] p-5 sm:p-6 shadow-[0_2px_10px_rgba(0,0,0,0.05)] -rotate-[0.6deg] w-full max-w-2xl">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono text-neutral-700 mb-2">
                            <span className="font-bold uppercase">
                              {t(secretLog.moodEn, secretLog.moodId)}
                            </span>
                            <span>{secretLog.techTrophy}</span>
                          </div>
                          <p
                            style={{ fontFamily: "var(--font-caveat), cursive" }}
                            className="text-xl sm:text-2xl text-neutral-900 leading-snug"
                          >
                            &ldquo;{t(secretLog.en, secretLog.id)}&rdquo;
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
        </div>
      </div>
    </section>
  );
}
