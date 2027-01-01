"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  qEn: string;
  qId: string;
  aEn: string;
  aId: string;
}

const FAQS: FAQItem[] = [
  {
    qEn: "How quickly can I expect a response to my message?",
    qId: "Berapa lama estimasi balasan untuk pesan yang dikirim?",
    aEn: "I typically respond within 12 to 24 hours on business days. For urgent engineering matters or quick discussions, reaching out via LinkedIn or direct email is also welcome.",
    aId: "Saya biasanya merespons dalam waktu 12 hingga 24 jam pada hari kerja. Untuk kebutuhan mendesak atau diskusi cepat, Anda juga bisa menghubungi melalui LinkedIn atau email langsung.",
  },
  {
    qEn: "Are you open to freelance projects or full-time opportunities?",
    qId: "Apakah terbuka untuk proyek freelance atau peluang kerja purna waktu?",
    aEn: "Yes! I am actively open to freelance web development projects, contractor roles, internships, and full-time software engineering opportunities focusing on modern frontend (React/Next.js) and secure architectures.",
    aId: "Ya! Saya sangat terbuka untuk proyek pembuatan website/aplikasi (freelance), posisi magang, kontrak, hingga peluang kerja purna waktu yang berfokus pada Front-End modern (React/Next.js) serta implementasi arsitektur yang aman.",
  },
  {
    qEn: "What is your primary tech stack for building web applications?",
    qId: "Apa tech stack utama yang biasa digunakan untuk membangun aplikasi?",
    aEn: "My daily core stack revolves around Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, and Turso / PostgreSQL / Express.js on the backend. I emphasize performant code, accessible interfaces, and strict security validation.",
    aId: "Tech stack utama saya berpusat pada Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, serta backend menggunakan Turso / PostgreSQL / Express.js. Saya memprioritaskan performa tinggi, aksesibilitas, dan validasi keamanan ketat.",
  },
  {
    qEn: "Can you help with web security audits or hardening existing web apps?",
    qId: "Bisakah membantu audit keamanan dasar atau penguatan keamanan aplikasi web?",
    aEn: "Certainly. Armed with Google Network Security Specialization credentials, I can help review authentication flows, HTTPS/CORS configurations, input sanitization, database query injection prevention, and security headers.",
    aId: "Tentu. Berbekal spesialisasi Google Network Security, saya dapat membantu meninjau alur autentikasi, konfigurasi HTTPS/CORS, sanitasi input, pencegahan SQL/NoSQL injection, hingga penerapan security headers.",
  },
];

export default function ContactFAQSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    const isOpening = openIndex !== index;
    setOpenIndex(isOpening ? index : null);
  };

  return (
    <section className="relative w-full py-10 sm:py-16 max-w-5xl mx-auto px-6 sm:px-10">
      {/* Yellow Figma Selection Frame matching /about AboutBioSection */}
      <div className="relative w-full md:min-h-[530px] bg-white border-2 border-[#EAB308] p-6 sm:p-10 md:p-12 shadow-sm">
        {/* 4 Figma Corner Handles */}
        <div className="w-2.5 h-2.5 bg-white border border-[#EAB308] absolute -top-1.5 -left-1.5 z-20 pointer-events-none" />
        <div className="w-2.5 h-2.5 bg-white border border-[#EAB308] absolute -top-1.5 -right-1.5 z-20 pointer-events-none" />
        <div className="w-2.5 h-2.5 bg-white border border-[#EAB308] absolute -bottom-1.5 -left-1.5 z-20 pointer-events-none" />
        <div className="w-2.5 h-2.5 bg-white border border-[#EAB308] absolute -bottom-1.5 -right-1.5 z-20 pointer-events-none" />

        {/* Top-Left Figma Tag */}
        <div className="absolute -top-3.5 left-4 bg-[#EAB308] text-[#111212] font-mono text-[11px] font-black px-2.5 py-0.5 tracking-wider uppercase select-none shadow-xs">
          {t("FAQ", "PERTANYAAN UMUM")}
        </div>

        {/* Clean Editorial Heading */}
        <div className="pb-5 mb-2 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111212]">
            {t("Frequently asked questions", "Pertanyaan yang sering diajukan")}
          </h2>
          <span
            style={{ fontFamily: "var(--font-caveat), cursive" }}
            className="text-xl text-neutral-600"
          >
            {t("quick answers", "jawaban singkat")}
          </span>
        </div>

        {/* Clean Accordion List */}
        <div className="divide-y divide-neutral-200 select-none">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="py-5">
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <div className="flex items-baseline gap-3 sm:gap-4 pr-2">
                    <span className="font-mono text-xs text-neutral-400 shrink-0">
                      0{index + 1}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-[#111212] group-hover:text-neutral-700 transition-colors">
                      {t(faq.qEn, faq.qId)}
                    </span>
                  </div>

                  <span className="w-7 h-7 shrink-0 rounded-full bg-[#EDEDED] group-hover:bg-[#111212] group-hover:text-white flex items-center justify-center transition-colors">
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pl-7 sm:pl-9 pr-8 sm:pr-10 text-sm text-neutral-600 leading-relaxed">
                        {t(faq.aEn, faq.aId)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
