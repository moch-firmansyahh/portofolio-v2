"use client";

import React from "react";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import LetsTalkSection from "@/components/home/LetsTalkSection";
import ContactSection from "@/components/home/ContactSection";
import MobileHomeSection from "@/components/home/MobileHomeSection";
import type { Project } from "@/types/project";
import type { PersonalInfo } from "@/types/profile";

interface HomeSectionProps {
  initialProjects?: Project[];
  initialProfile?: PersonalInfo;
}

/**
 * HomeSection
 * - Mobile (< md): Dedicated MobileHomeSection yang ringkas, cepat, dan nyaman di jempol
 * - Desktop (md+): Seluruh alur penuh signature Hero → About → Projects → Let's Talk → Contact
 */
export default function HomeSection({
  initialProjects,
  initialProfile,
}: HomeSectionProps) {
  return (
    <div id="home-section" className="flex flex-col w-full">
      {/* Dedicated Mobile Home View */}
      <div className="md:hidden w-full">
        <MobileHomeSection
          initialProjects={initialProjects}
          initialProfile={initialProfile}
        />
      </div>

      {/* Full Desktop Experience (100% unchanged) */}
      <div className="hidden md:flex flex-col w-full">
        <HeroSection />
        <AboutSection />
        <ProjectsSection initialProjects={initialProjects} />
        <LetsTalkSection />
        <ContactSection initialProfile={initialProfile} />
      </div>
    </div>
  );
}
