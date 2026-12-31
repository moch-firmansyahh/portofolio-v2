import SmoothScroll from "@/components/effects/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import MeasurementRuler from "@/components/layout/MeasurementRuler";
import Footer from "@/components/layout/Footer";
import ProjectsCatalogSection from "@/components/projects/ProjectsCatalogSection";
import LetsTalkSection from "@/components/home/LetsTalkSection";
import { getProjectsServer } from "@/services/portfolioServer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects — Moch. Firmansyah",
  description:
    "Explore the complete portfolio of web applications, full-stack systems, frontend engineering case studies, and modern UI/UX architectures by Moch. Firmansyah.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getProjectsServer();

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-white bg-blueprint-grid text-[#111212] relative selection:bg-neutral-900 selection:text-white">
        {/* Top Architectural Navbar & Single Measurement Ruler (1:1 with Nudge Folio) */}
        <Navbar />
        <MeasurementRuler position="top" />

        {/* Main Content Area: 1:1 Matching Nudge Folio Case Studies Layout */}
        <main className="flex-1 flex flex-col bg-transparent">
          {/* Projects Folder-Tab Catalog Section */}
          <ProjectsCatalogSection initialProjects={projects} />

          {/* Let's Talk CTA Section (1:1 with Nudge Folio Case Study Bottom CTA) */}
          <LetsTalkSection />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
