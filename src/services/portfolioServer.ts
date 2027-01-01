import { turso } from "@/lib/turso";
import { sortExperiences } from "@/lib/experienceSort";
import { sanitizeExternalUrl, sanitizeImageSrc } from "@/lib/url";
import {
  PROJECTS as STATIC_PROJECTS,
  SKILL_CATEGORIES as STATIC_SKILL_CATEGORIES,
  PERSONAL_INFO as STATIC_PERSONAL_INFO,
  EXPERIENCES as STATIC_EXPERIENCES,
} from "@/data/portfolioData";
import type { Project } from "@/types/project";
import type { Skill, SkillCategory } from "@/types/skill";
import type { PersonalInfo } from "@/types/profile";
import type { ExperienceItem } from "@/types/experience";

if (typeof window !== "undefined") {
  throw new Error("portfolioServer must only be imported on the server.");
}

function safeParseJson<T>(val: unknown, fallback: T): T {
  if (Array.isArray(val)) return val as unknown as T;
  if (typeof val === "string") {
    try {
      return JSON.parse(val) as T;
    } catch {
      return fallback;
    }
  }
  return fallback;
}

function toPublicProfile(profile: PersonalInfo): PersonalInfo {
  const publicProfile: PersonalInfo = {
    ...profile,
    socialLinks: {
      github:
        sanitizeExternalUrl(profile.socialLinks.github) ||
        STATIC_PERSONAL_INFO.socialLinks.github,
      linkedin:
        sanitizeExternalUrl(profile.socialLinks.linkedin) ||
        STATIC_PERSONAL_INFO.socialLinks.linkedin,
      instagram:
        sanitizeExternalUrl(profile.socialLinks.instagram) ||
        STATIC_PERSONAL_INFO.socialLinks.instagram,
      tiktok:
        sanitizeExternalUrl(profile.socialLinks.tiktok) ||
        STATIC_PERSONAL_INFO.socialLinks.tiktok,
    },
  };
  delete publicProfile.phone;
  return publicProfile;
}

function safeDecodeParam(value: string): string | null {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

export async function getProjectsServer(): Promise<Project[]> {
  if (!turso) return STATIC_PROJECTS;
  try {
    const result = await turso.execute("SELECT * FROM projects");
    if (!result.rows || result.rows.length === 0) return STATIC_PROJECTS;

    return result.rows.map((d) => ({
      id: String(d.id),
      title: String(d.title || ""),
      subtitle: String(d.subtitle || ""),
      category: String(d.category || "Web App"),
      image: sanitizeImageSrc(
        d.image ? String(d.image) : undefined,
        "/projects/manajemen-kontrakan.png"
      ),
      description: String(d.description || ""),
      longDescription: String(
        d.long_description || d.longDescription || d.description || ""
      ),
      tags: safeParseJson<string[]>(d.tags, []),
      metrics: d.metrics ? String(d.metrics) : undefined,
      year: String(d.year || "2024"),
      date: d.date ? String(d.date) : undefined,
      demoUrl: sanitizeExternalUrl(String(d.demo_url || d.demoUrl || "")) || "#",
      githubUrl:
        sanitizeExternalUrl(String(d.github_url || d.githubUrl || "")) || "#",
      highlights: safeParseJson<string[]>(d.highlights, []),
      featured: Boolean(d.featured),
    }));
  } catch (error) {
    console.warn("Server Turso projects error:", error);
    return STATIC_PROJECTS;
  }
}

export async function getProjectByIdServer(id: string): Promise<Project | null> {
  const decoded = safeDecodeParam(id);
  if (!decoded) return null;

  const projects = await getProjectsServer();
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

export async function getSkillCategoriesServer(): Promise<SkillCategory[]> {
  if (!turso) return STATIC_SKILL_CATEGORIES;
  try {
    const result = await turso.execute("SELECT * FROM skills");
    if (!result.rows || result.rows.length === 0) return STATIC_SKILL_CATEGORIES;

    const categoryMap = new Map<string, Skill[]>();

    result.rows.forEach((row) => {
      const cat = String(row.category || "Technical Skills");
      if (!categoryMap.has(cat)) {
        categoryMap.set(cat, []);
      }
      categoryMap.get(cat)!.push({
        id: row.id ? String(row.id) : undefined,
        name: String(row.name || ""),
        category: cat,
        level: String(row.level || "Proficient"),
        percent:
          row.percent !== null && row.percent !== undefined
            ? Number(row.percent)
            : undefined,
        logo: row.logo ? String(row.logo) : undefined,
        highlight: Boolean(row.highlight),
        issuer: row.issuer ? String(row.issuer) : undefined,
        issueDate:
          row.issue_date || row.issueDate
            ? String(row.issue_date || row.issueDate)
            : undefined,
        credentialId:
          row.credential_id || row.credentialId
            ? String(row.credential_id || row.credentialId)
            : undefined,
      });
    });

    const predefinedOrder = [
      "Front-End Web Development",
      "Back-End Development",
      "Programming Languages",
      "Database & Storage",
      "Authentication & Security",
      "Deployment & Testing",
      "Developer Tools",
      "Soft Skills & Professional",
      "Achievements & Certifications",
    ];

    const finalResult: SkillCategory[] = [];
    predefinedOrder.forEach((title) => {
      if (categoryMap.has(title)) {
        finalResult.push({ title, skills: categoryMap.get(title)! });
        categoryMap.delete(title);
      }
    });

    categoryMap.forEach((skills, title) => {
      finalResult.push({ title, skills });
    });

    return finalResult.length > 0 ? finalResult : STATIC_SKILL_CATEGORIES;
  } catch (error) {
    console.warn("Server Turso skills error:", error);
    return STATIC_SKILL_CATEGORIES;
  }
}

export async function getProfileServer(): Promise<PersonalInfo> {
  if (!turso) return toPublicProfile(STATIC_PERSONAL_INFO);
  try {
    const result = await turso.execute("SELECT * FROM profile LIMIT 1");
    if (!result.rows || result.rows.length === 0) {
      return toPublicProfile(STATIC_PERSONAL_INFO);
    }

    const row = result.rows[0];
    const social = safeParseJson<Record<string, string>>(row.social_links, {});

    return toPublicProfile({
      name: String(row.name || STATIC_PERSONAL_INFO.name),
      shortName: String(
        row.short_name || row.shortName || STATIC_PERSONAL_INFO.shortName
      ),
      role: String(row.role || row.headline || STATIC_PERSONAL_INFO.role),
      headline: row.headline ? String(row.headline) : undefined,
      subheadline: String(
        row.subheadline || row.about || STATIC_PERSONAL_INFO.subheadline
      ),
      about: row.about ? String(row.about) : STATIC_PERSONAL_INFO.about,
      tagline: row.tagline ? String(row.tagline) : STATIC_PERSONAL_INFO.tagline,
      bio: row.bio ? String(row.bio) : STATIC_PERSONAL_INFO.bio,
      status: String(row.status || STATIC_PERSONAL_INFO.status),
      location: String(row.location || STATIC_PERSONAL_INFO.location),
      email: String(row.email || STATIC_PERSONAL_INFO.email),
      avatar: row.avatar ? String(row.avatar) : undefined,
      resumeUrl: String(
        row.resume_url || row.resumeUrl || STATIC_PERSONAL_INFO.resumeUrl
      ),
      socialLinks: {
        github: social.github || STATIC_PERSONAL_INFO.socialLinks.github,
        linkedin: social.linkedin || STATIC_PERSONAL_INFO.socialLinks.linkedin,
        instagram: social.instagram || STATIC_PERSONAL_INFO.socialLinks.instagram,
        tiktok: social.tiktok || STATIC_PERSONAL_INFO.socialLinks.tiktok,
      },
      stats: STATIC_PERSONAL_INFO.stats,
    });
  } catch (error) {
    console.warn("Server Turso profile error:", error);
    return toPublicProfile(STATIC_PERSONAL_INFO);
  }
}

export async function getExperiencesServer(): Promise<ExperienceItem[]> {
  if (!turso) return sortExperiences(STATIC_EXPERIENCES);
  try {
    const result = await turso.execute("SELECT * FROM experiences");
    if (!result.rows || result.rows.length === 0) {
      return sortExperiences(STATIC_EXPERIENCES);
    }

    const mapped: ExperienceItem[] = result.rows.map((row) => ({
      id: row.id ? String(row.id) : undefined,
      period: String(row.period || ""),
      role: String(row.role || ""),
      company: String(row.company || ""),
      location: String(row.location || ""),
      description: String(row.description || ""),
      technologies: safeParseJson<string[]>(row.technologies, []),
      type: row.type ? String(row.type) : undefined,
    }));

    return sortExperiences(mapped);
  } catch (error) {
    console.warn("Server Turso experiences error:", error);
    return sortExperiences(STATIC_EXPERIENCES);
  }
}
