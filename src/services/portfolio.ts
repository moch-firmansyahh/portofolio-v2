import { sortExperiences } from "@/lib/experienceSort";
import {
  PROJECTS as STATIC_PROJECTS,
  SKILL_CATEGORIES as STATIC_SKILL_CATEGORIES,
  PERSONAL_INFO as STATIC_PERSONAL_INFO,
  EXPERIENCES as STATIC_EXPERIENCES,
} from "@/data/portfolioData";
import type { Project } from "@/types/project";
import type { SkillCategory } from "@/types/skill";
import type { PersonalInfo } from "@/types/profile";
import type { ExperienceItem } from "@/types/experience";

export { sortExperiences };

function getPublicFallbackProfile(): PersonalInfo {
  const profile: PersonalInfo = { ...STATIC_PERSONAL_INFO };
  delete profile.phone;
  return profile;
}

function safeDecodeParam(value: string): string | null {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

/**
 * Mengambil daftar proyek (client-safe melalui API route)
 */
export async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch("/api/portfolio?type=projects");
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) return data;
    }
  } catch (err) {
    console.warn("Client fetch projects error, using static fallback:", err);
  }
  return STATIC_PROJECTS;
}

/**
 * Mengambil satu proyek berdasarkan ID (client-safe)
 */
export async function getProjectById(id: string): Promise<Project | null> {
  const decoded = safeDecodeParam(id);
  if (!decoded) return null;

  const projects = await getProjects();
  const normalized = decoded.toLowerCase().trim();
  const found = projects.find((p) => {
    if (String(p.id).toLowerCase() === normalized) return true;
    const titleSlug = (p.title || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return titleSlug === normalized;
  });
  return found || null;
}

/**
 * Mengambil daftar kategori keahlian (client-safe melalui API route)
 */
export async function getSkillCategories(): Promise<SkillCategory[]> {
  try {
    const res = await fetch("/api/portfolio?type=skills");
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) return data;
    }
  } catch (err) {
    console.warn("Client fetch skills error, using static fallback:", err);
  }
  return STATIC_SKILL_CATEGORIES;
}

/**
 * Mengambil data profil publik (client-safe melalui API route)
 */
export async function getProfile(): Promise<PersonalInfo> {
  try {
    const res = await fetch("/api/portfolio?type=profile");
    if (res.ok) {
      const data = await res.json();
      if (data && data.name) return data;
    }
  } catch (err) {
    console.warn("Client fetch profile error, using static fallback:", err);
  }
  return getPublicFallbackProfile();
}

/**
 * Mengambil daftar pengalaman (client-safe melalui API route)
 */
export async function getExperiences(): Promise<ExperienceItem[]> {
  try {
    const res = await fetch("/api/portfolio?type=experiences");
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) return sortExperiences(data);
    }
  } catch (err) {
    console.warn("Client fetch experiences error, using static fallback:", err);
  }
  return sortExperiences(STATIC_EXPERIENCES);
}
