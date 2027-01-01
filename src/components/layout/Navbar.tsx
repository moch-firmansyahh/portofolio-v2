"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface NavItem {
  key: string;
  nameEn: string;
  nameId: string;
  href: string;
  iconType:
    | "home"
    | "asterisk"
    | "casestudy"
    | "services"
    | "journal"
    | "award"
    | "playground"
    | "contact";
}

const NAV_ITEMS: NavItem[] = [
  { key: "home", nameEn: "Home", nameId: "Beranda", href: "/", iconType: "home" },
  { key: "about", nameEn: "About", nameId: "Tentang", href: "/about", iconType: "asterisk" },
  { key: "skills", nameEn: "Skills", nameId: "Keahlian", href: "/skills", iconType: "services" },
  { key: "projects", nameEn: "Projects", nameId: "Proyek", href: "/projects", iconType: "casestudy" },
  { key: "experience", nameEn: "Experience", nameId: "Pengalaman", href: "/experience", iconType: "journal" },
  { key: "certificates", nameEn: "Certificates", nameId: "Sertifikat", href: "/certificates", iconType: "award" },
  { key: "playground", nameEn: "Playground", nameId: "Playground", href: "/playground", iconType: "playground" },
  { key: "contact", nameEn: "Contact", nameId: "Kontak", href: "/contact", iconType: "contact" },
];

const DESKTOP_NAV_ITEMS = NAV_ITEMS.filter((item) => item.key !== "contact");

function NavIcon({ type, className = "" }: { type: NavItem["iconType"]; className?: string }) {
  switch (type) {
    case "home":
      return <Home className={`w-3.5 h-3.5 fill-current ${className}`} />;
    case "asterisk":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path
            d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "services":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M6 8c0-3.3 2.7-6 6-6s6 2.7 6 6c0 2-1 3.8-2.5 4.8 1.5 1 2.5 2.8 2.5 4.8 0 3.3-2.7 6-6 6s-6-2.7-6-6c0-2 1-3.8 2.5-4.8C7 11.8 6 10 6 8z" />
        </svg>
      );
    case "casestudy":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M4 6h16v3H4zM7 11h10v2H7zM4 15h16v3H4z" />
        </svg>
      );
    case "journal":
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className={className}
        >
          <path d="M12 22V10M12 10L6 4M12 10l6-6M6 4h3M18 4h-3" />
        </svg>
      );
    case "award":
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <circle cx="12" cy="8" r="5" />
          <path d="M15.5 12.5 17 21l-5-2.5L7 21l1.5-8.5" />
        </svg>
      );
    case "playground":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M3 21h18v-5h-6v-5h-6V6H3z" />
        </svg>
      );
    case "contact":
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const activeItem =
    NAV_ITEMS.find((item) =>
      item.key === "home" ? pathname === "/" : pathname.startsWith(item.href)
    ) || NAV_ITEMS[0];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    if (href === "/" && pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white select-none">
      {/* ── Desktop Topbar (lg+): Clean Figma Editorial Strip ── */}
      <div className="hidden lg:flex h-14 border-b border-neutral-300 items-stretch justify-between bg-white relative w-full">
        <div className="flex-1 min-w-0 overflow-x-auto scrollbar-none flex items-stretch">
          <nav className="flex items-stretch shrink-0">
            {DESKTOP_NAV_ITEMS.map((item) => {
              const isActive = item.key === activeItem.key;
              const label = language === "ID" ? item.nameId : item.nameEn;

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative h-full px-4 xl:px-5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors shrink-0 border-r border-neutral-200/80 cursor-pointer select-none ${
                    isActive
                      ? "bg-[#38C6F4] text-[#111212]"
                      : "text-neutral-600 hover:text-[#111212] hover:bg-[#F8F9FA]"
                  }`}
                >
                  <NavIcon
                    type={item.iconType}
                    className={isActive ? "text-[#111212]" : "text-neutral-500"}
                  />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Flat Language Switcher (EN | ID) & Single Signature Contact CTA */}
        <div className="flex items-center gap-3 px-4 shrink-0 bg-white border-l border-neutral-200/80 z-20">
          <div className="flex items-center border border-neutral-300 bg-[#F8F9FA] font-mono text-xs font-semibold overflow-hidden">
            <button
              type="button"
              onClick={() => setLanguage("EN")}
              className={`px-2.5 h-8 transition-colors cursor-pointer ${
                language === "EN"
                  ? "bg-[#111212] text-white"
                  : "text-neutral-600 hover:bg-[#EDEDED]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("ID")}
              className={`px-2.5 h-8 transition-colors cursor-pointer ${
                language === "ID"
                  ? "bg-[#111212] text-white"
                  : "text-neutral-600 hover:bg-[#EDEDED]"
              }`}
            >
              ID
            </button>
          </div>

          <Link
            href="/contact"
            className={`h-8 inline-flex items-stretch font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer shrink-0 ${
              activeItem.key === "contact"
                ? "bg-[#38C6F4] text-[#111212]"
                : "bg-[#111212] hover:bg-neutral-800 text-white"
            }`}
          >
            <span
              className={`w-8 flex items-center justify-center shrink-0 ${
                activeItem.key === "contact"
                  ? "bg-[#111212] text-[#38C6F4]"
                  : "bg-[#38C6F4] text-[#111212]"
              }`}
            >
              <NavIcon type="contact" />
            </span>
            <span className="px-3.5 flex items-center">
              {t("Contact", "Kontak")}
            </span>
          </Link>
        </div>
      </div>

      {/* ── Mobile & Tablet Topbar (< lg): Spacious Brand + Language + Menu Toggle ── */}
      <div className="flex lg:hidden h-14 border-b border-neutral-300 bg-white px-3 items-center justify-between gap-2 relative z-50">
        {/* Left: Active Page / Home Indicator */}
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "/")}
          className="inline-flex items-center gap-2.5 min-w-0 cursor-pointer"
        >
          <span className="w-9 h-9 bg-[#00C2FF] text-[#111212] flex items-center justify-center shrink-0">
            <NavIcon type={activeItem.iconType} className="text-[#111212]" />
          </span>
          <span className="font-mono text-xs font-black uppercase tracking-wider text-[#111212] truncate">
            {activeItem.key === "home"
              ? "FIRMAN"
              : language === "ID"
              ? activeItem.nameId
              : activeItem.nameEn}
          </span>
        </Link>

        {/* Right: Compact Language Switcher & Hamburger Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center border border-neutral-300 bg-[#F8F9FA] text-xs font-mono font-bold overflow-hidden">
            <button
              type="button"
              onClick={() => setLanguage("EN")}
              className={`px-2.5 h-9 transition-colors cursor-pointer ${
                language === "EN"
                  ? "bg-[#111212] text-white"
                  : "text-neutral-600 hover:bg-[#EDEDED]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("ID")}
              className={`px-2.5 h-9 transition-colors cursor-pointer ${
                language === "ID"
                  ? "bg-[#111212] text-white"
                  : "text-neutral-600 hover:bg-[#EDEDED]"
              }`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={t("Toggle navigation menu", "Buka atau tutup menu navigasi")}
            className={`w-10 h-10 flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
              mobileOpen
                ? "bg-[#111212] text-white"
                : "bg-[#EDEDED] text-[#111212] hover:bg-neutral-200"
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Slide-Down Navigation Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Click-outside backdrop */}
            <motion.button
              type="button"
              aria-label={t("Close menu", "Tutup menu")}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 top-14 bg-black/25 backdrop-blur-[1px] z-40 cursor-default"
            />

            {/* Slide-down 2-column grid panel */}
            <motion.nav
              aria-label={t("Mobile navigation", "Navigasi mobile")}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="lg:hidden absolute left-0 right-0 top-full z-50 bg-white border-b-2 border-[#00C2FF] shadow-xl p-4"
            >
              <div className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = item.key === activeItem.key;
                  const label = language === "ID" ? item.nameId : item.nameEn;

                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`min-h-[48px] px-3.5 py-3 flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                        isActive
                          ? "bg-[#00C2FF] text-[#111212]"
                          : "bg-[#F8F9FA] text-neutral-800 hover:bg-[#EDEDED]"
                      }`}
                    >
                      <NavIcon
                        type={item.iconType}
                        className={isActive ? "text-[#111212]" : "text-neutral-600"}
                      />
                      <span className="truncate">{label}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Subtle footer strip without duplicate Contact CTA */}
              <div className="mt-3 pt-3 border-t border-neutral-200 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                <span>Moch. Firmansyah</span>
                <span>Bandung, ID</span>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
