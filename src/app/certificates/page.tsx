import SmoothScroll from "@/components/effects/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import MeasurementRuler from "@/components/layout/MeasurementRuler";
import Footer from "@/components/layout/Footer";
import CertificatesGallerySection from "@/components/certificates/CertificatesGallerySection";
import LetsTalkSection from "@/components/home/LetsTalkSection";
import ContactSection from "@/components/home/ContactSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certificates & Honors — Moch. Firmansyah",
  description:
    "Explore the verified professional certifications, national hackathon awards, and engineering credentials of Moch. Firmansyah in Cloud Architecture, AI, Cyber Security, and Web Engineering.",
};

export default function CertificatesPage() {
  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-white bg-blueprint-grid text-[#111212] relative selection:bg-neutral-900 selection:text-white">
        {/* Top Architectural Navbar & Measurement Ruler (Matching Nudge Folio) */}
        <Navbar />
        <MeasurementRuler position="top" />

        {/* Main Content Area: 1:1 Matching Nudge Folio Blog/Journal Page Layout */}
        <main className="flex-1 flex flex-col bg-transparent">
          {/* Certificate Cards Gallery with Filter & Modal */}
          <CertificatesGallerySection />

          {/* Let's Talk & Contact CTA Sections */}
          <LetsTalkSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
