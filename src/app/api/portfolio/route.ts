import { NextRequest, NextResponse } from "next/server";
import {
  getProjectsServer,
  getSkillCategoriesServer,
  getProfileServer,
  getExperiencesServer,
} from "@/services/portfolioServer";

const ALLOWED_TYPES = new Set([
  "projects",
  "skills",
  "profile",
  "experiences",
]);

const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");

  if (type !== null && !ALLOWED_TYPES.has(type)) {
    return NextResponse.json(
      { error: "Invalid type parameter" },
      { status: 400 }
    );
  }

  if (type === "projects") {
    const data = await getProjectsServer();
    return NextResponse.json(data, { headers: CACHE_HEADERS });
  }

  if (type === "skills") {
    const data = await getSkillCategoriesServer();
    return NextResponse.json(data, { headers: CACHE_HEADERS });
  }

  if (type === "profile") {
    const data = await getProfileServer();
    return NextResponse.json(data, { headers: CACHE_HEADERS });
  }

  if (type === "experiences") {
    const data = await getExperiencesServer();
    return NextResponse.json(data, { headers: CACHE_HEADERS });
  }

  // Default (no type param): return all public portfolio collections
  const [projects, skills, profile, experiences] = await Promise.all([
    getProjectsServer(),
    getSkillCategoriesServer(),
    getProfileServer(),
    getExperiencesServer(),
  ]);

  return NextResponse.json(
    {
      projects,
      skills,
      profile,
      experiences,
    },
    { headers: CACHE_HEADERS }
  );
}
