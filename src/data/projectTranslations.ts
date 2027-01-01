import type { Language } from "@/context/LanguageContext";
import type { Project } from "@/types/project";

interface ProjectTranslation {
  subtitle: string;
  description: string;
  longDescription: string;
  highlights: string[];
  metrics?: string;
  date?: string;
  category?: string;
}

const PROJECT_TRANSLATIONS_EN: Record<string, ProjectTranslation> = {
  simgizi: {
    subtitle: "AI-Powered Malnutrition & Stunting Early Detection App for Posyandu",
    description:
      "An AI web application helping Posyandu health workers detect malnutrition and stunting risks in toddlers (0–59 months), built with Next.js, TypeScript, and Tailwind CSS. Features an automated WHO & Permenkes No. 2/2020 Z-score engine and Gemini API integration.",
    longDescription:
      "SimGizi is an AI-powered web application designed specifically for Posyandu cadres and health workers to monitor toddler growth (0–59 months) and detect early signs of malnutrition and stunting. It implements an automated anthropometric Z-score calculation engine (Weight-for-Age, Height-for-Age, Weight-for-Height) following WHO and Indonesian Ministry of Health (Permenkes No. 2/2020) standards, smart nutrition guidance via Gemini API with fail-safe fallback protection, a health trend monitoring dashboard, and PDF examination report exports. This project won 3rd Place at CCI THE HACK (2026).",
    highlights: [
      "Rule-based Z-score calculation engine (W/A, H/A, W/H) adhering to WHO & Permenkes No. 2/2020 standards",
      "Gemini API integration for actionable nutrition and follow-up recommendations with fail-safe fallback handling",
      "Comprehensive monitoring dashboard with early stunting detection, anthropometric history, and PDF report exports",
      "Awarded 3rd Place at the CCI THE HACK (2026) hackathon competition",
    ],
    metrics: "3rd Place CCI THE HACK • AI-Powered • WHO Z-Score Standard",
    date: "10 August 2026",
    category: "AI & Health Web App",
  },
  voluntrip: {
    subtitle: "Interactive Trip Planner, Itinerary Builder & Group Budget Manager",
    description:
      "A modern travel planning platform for organizing schedules (rundowns), managing shared budgets, and tracking expenses in real time with an interactive route map.",
    longDescription:
      "Voluntrip is a modern trip planning platform built to help travelers and groups create itineraries, manage shared budgets, and track expenses in real time. With an intuitive drag-and-drop interface, Voluntrip keeps schedules conflict-free, easy to rearrange, and effortlessly shareable with fellow trip members.",
    highlights: [
      "Interactive itinerary & rundown builder with Drag & Drop (Dnd-Kit) and sequential conflict-free auto-rescheduling",
      "Destination autocomplete powered by Photon OpenStreetMap API (Komoot) with Leaflet map pin visualization",
      "Expense tracker, budgeting, and automatic equal-share bill splitter across trip members",
      "Encrypted JWT authentication with HTTP-only cookies, 30-day Remember Me option, and instant logout",
      "Standalone PWA support, smooth splash screen, and unique token-based public share links",
    ],
    metrics: "Drag & Drop • Real-time Budgeting • PWA Ready",
    date: "15 July 2026",
    category: "Web App",
  },
  "manajemen-kontrakan-pa-iman": {
    subtitle: "Centralized Rental Property & Monthly Finance Management System",
    description:
      "A full-stack digital management web app built for boarding-house owners to manage rooms, tenant records (active & alumni), and monthly payment histories efficiently.",
    longDescription:
      "Kontrakan Pa Iman is a centralized management system for boarding-house operations. It enables property owners to monitor room units, manage active and alumni tenants, log monthly financial transactions, and view real-time occupancy and revenue analytics. Engineered with Next.js 16, Express.js 5, Prisma ORM, and PostgreSQL.",
    highlights: [
      "Real-time summary dashboard with 4 interactive stat cards, pending rent monitoring, and notification popover",
      "Room management with instant search & type filters, CRUD modals, and complete per-room transaction history",
      "Tenant management with Active & Alumni tabs, full identity profiles, and automated checkout flow",
      "Payment & receipt management with monthly billing status tracking, period filters, and printable invoice pages",
      "Smooth Dark/Light dual theme, custom welcome screen & loader, and standalone PWA installation support",
    ],
    metrics: "Full-Stack • Real-time Stats • PWA Ready",
    date: "20 May 2026",
    category: "Web App",
  },
};

export function getLocalizedProject(project: Project, language: Language): Project {
  if (language === "ID") {
    return project;
  }

  const tr = PROJECT_TRANSLATIONS_EN[project.id];
  if (!tr) {
    return project;
  }

  return {
    ...project,
    subtitle: tr.subtitle,
    description: tr.description,
    longDescription: tr.longDescription,
    highlights: tr.highlights,
    metrics: tr.metrics ?? project.metrics,
    date: tr.date ?? project.date,
    category: tr.category ?? project.category,
  };
}
