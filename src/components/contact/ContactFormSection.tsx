"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { sendContactMessage } from "@/services/contact";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { sanitizeExternalUrl } from "@/lib/url";
import {
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";

interface ContactFormProps {
  userEmail?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
}

const TOPIC_PRESETS = [
  { key: "project", labelEn: "Web App / Project", labelId: "Proyek / Web App" },
  { key: "job", labelEn: "Job / Internship", labelId: "Karier / Magang" },
  { key: "security", labelEn: "Security Review", labelId: "Review Keamanan" },
  { key: "chat", labelEn: "Just Saying Hi", labelId: "Sapa Santai" },
];

export default function ContactFormSection({
  userEmail = PERSONAL_INFO.email,
  githubUrl = PERSONAL_INFO.socialLinks.github,
  linkedinUrl = PERSONAL_INFO.socialLinks.linkedin,
  instagramUrl = PERSONAL_INFO.socialLinks.instagram,
  tiktokUrl = PERSONAL_INFO.socialLinks.tiktok,
}: ContactFormProps) {
  const { language, t } = useLanguage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [botField, setBotField] = useState("");

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(userEmail)
        .then(() => {
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 2000);
        })
        .catch(() => {});
    }
  };

  const handleTopicSelect = (presetLabel: string) => {
    setSubject(presetLabel);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMessage(
        t("Please fill in your name, email, and message.", "Harap lengkapi nama, email, dan pesan Anda.")
      );
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await sendContactMessage({
        name,
        email,
        subject: subject || t("Inquiry from Portfolio", "Pertanyaan dari Portofolio"),
        message,
        botField,
        language,
      });

      if (res.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMessage(
          res.error || t("Failed to send message. Please try again.", "Gagal mengirimkan pesan. Silakan coba lagi.")
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        t("Network error. Please try again or reach out directly.", "Terjadi kesalahan jaringan. Silakan hubungi via email langsung.")
      );
    }
  };

  return (
    <section className="relative w-full py-8 sm:py-12 max-w-5xl mx-auto px-6 sm:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* ── Left Column: Flat Pastel Info Cards matching /about StorySection ── */}
        <div className="lg:col-span-5 space-y-4">
          {/* Email Pastel Card */}
          <div className="bg-[#FBE5A2] p-6 sm:p-7 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-700">
                {t("Email", "Email")}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/80 hover:bg-white text-[#111212] font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                title={t("Copy email", "Salin email")}
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0D4834]" />
                    <span>{t("Copied", "Tersalin")}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t("Copy", "Salin")}</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-base sm:text-lg font-bold text-[#111212] break-all">
              {userEmail}
            </p>
            <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
              {t(
                "Have a web project, open role, or just want to say hello? Drop a message anytime.",
                "Punya ide proyek web, peluang kolaborasi, atau sekadar ingin menyapa? Kirim pesan kapan saja."
              )}
            </p>
          </div>

          {/* Location & Availability Pastel Card */}
          <div className="bg-[#A9DFBF] p-6 sm:p-7 space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D4834] block">
              {t("Location & Availability", "Lokasi & Ketersediaan")}
            </span>
            <p className="text-base sm:text-lg font-bold text-[#111212]">
              {t("Bandung, West Java, Indonesia", "Bandung, Jawa Barat, Indonesia")}
            </p>
            <p className="text-xs sm:text-sm text-[#0D4834] leading-relaxed">
              {t(
                "UTC+7 · Open to internships, freelance projects, and tech collaborations.",
                "UTC+7 · Terbuka untuk magang, proyek freelance, dan kolaborasi teknologi."
              )}
            </p>
          </div>

          {/* Clean Social Links */}
          <div className="grid grid-cols-2 gap-2.5 pt-1 font-mono text-xs font-semibold">
            {[
              { label: "GitHub", href: sanitizeExternalUrl(githubUrl) },
              { label: "LinkedIn", href: sanitizeExternalUrl(linkedinUrl) },
              { label: "Instagram", href: sanitizeExternalUrl(instagramUrl) },
              { label: "TikTok", href: sanitizeExternalUrl(tiktokUrl) },
            ]
              .filter((social): social is { label: string; href: string } => Boolean(social.href))
              .map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 bg-white border border-neutral-200 hover:bg-[#111212] hover:text-white hover:border-[#111212] transition-colors group"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
          </div>
        </div>

        {/* ── Right Column: Cyan Figma Selection Frame Form ── */}
        <div className="lg:col-span-7">
          <div className="relative bg-white border-2 border-[#00C2FF] p-6 sm:p-8 md:p-10 shadow-sm">
            {/* 4 Figma Corner Handles */}
            <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -left-1.5 z-20 pointer-events-none" />
            <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -top-1.5 -right-1.5 z-20 pointer-events-none" />
            <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -left-1.5 z-20 pointer-events-none" />
            <div className="w-2.5 h-2.5 bg-white border border-[#00C2FF] absolute -bottom-1.5 -right-1.5 z-20 pointer-events-none" />

            {/* Top-Left Figma Tag */}
            <div className="absolute -top-3.5 left-4 bg-[#00C2FF] text-[#111212] font-mono text-[11px] font-black px-2.5 py-0.5 tracking-wider uppercase select-none shadow-xs">
              {t("SEND A MESSAGE", "KIRIM PESAN")}
            </div>

            {/* Header */}
            <div className="pb-4 mb-6 border-b border-neutral-200">
              <h2 className="text-xl sm:text-2xl font-bold text-[#111212] tracking-tight">
                {t("Send a direct message", "Kirim pesan langsung")}
              </h2>
              <p className="text-sm text-neutral-600 mt-1">
                {t(
                  "I usually reply within 12 to 24 hours on business days.",
                  "Biasanya saya membalas dalam 12 hingga 24 jam pada hari kerja."
                )}
              </p>
            </div>

            {/* Success State */}
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#A9DFBF]/40 p-6 sm:p-8 text-center my-2 space-y-3"
                >
                  <div className="w-12 h-12 bg-[#2FBC81] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-[#111212]">
                    {t("Message sent successfully!", "Pesan berhasil terkirim!")}
                  </h3>
                  <p className="text-sm text-neutral-700 max-w-md mx-auto leading-relaxed">
                    {t(
                      "Thank you for reaching out. Your message has been saved and I'll reply as soon as possible.",
                      "Terima kasih telah menghubungi. Pesan Anda sudah tersimpan dan akan segera saya balas."
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-2 px-5 py-2.5 bg-[#111212] hover:bg-[#00C2FF] hover:text-[#111212] text-white font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {t("Send another message", "Kirim pesan lain")}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Honeypot field */}
                  <input
                    type="text"
                    name="botField"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* Topic Presets */}
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-500 mb-2">
                      {t("Topic (optional)", "Topik (opsional)")}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {TOPIC_PRESETS.map((preset) => {
                        const presetLabel = t(preset.labelEn, preset.labelId);
                        const active = subject === presetLabel;
                        return (
                          <button
                            key={preset.key}
                            type="button"
                            onClick={() => handleTopicSelect(presetLabel)}
                            className={`px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                              active
                                ? "bg-[#111212] text-white"
                                : "bg-[#EDEDED] text-[#111212] hover:bg-neutral-200"
                            }`}
                          >
                            {presetLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600 mb-1.5">
                        {t("Your Name *", "Nama Anda *")}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t("e.g. Alex Pratama", "mis. Budi Santoso")}
                        className="w-full px-3.5 py-2.5 bg-[#F8F9FA] focus:bg-white border border-neutral-300 focus:border-[#00C2FF] font-sans text-sm text-[#111212] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600 mb-1.5">
                        {t("Your Email *", "Email Anda *")}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t("name@company.com", "nama@perusahaan.com")}
                        className="w-full px-3.5 py-2.5 bg-[#F8F9FA] focus:bg-white border border-neutral-300 focus:border-[#00C2FF] font-sans text-sm text-[#111212] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600 mb-1.5">
                      {t("Subject", "Subjek")}
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={t("What would you like to discuss?", "Apa yang ingin didiskusikan?")}
                      className="w-full px-3.5 py-2.5 bg-[#F8F9FA] focus:bg-white border border-neutral-300 focus:border-[#00C2FF] font-sans text-sm text-[#111212] focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                        {t("Your Message *", "Pesan Anda *")}
                      </label>
                      <span className="font-mono text-[11px] text-neutral-400">
                        {message.length}
                      </span>
                    </div>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t(
                        "Tell me about your project, timeline, or question...",
                        "Ceritakan tentang proyek, estimasi waktu, atau pertanyaan Anda..."
                      )}
                      className="w-full px-3.5 py-2.5 bg-[#F8F9FA] focus:bg-white border border-neutral-300 focus:border-[#00C2FF] font-sans text-sm text-[#111212] focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  {/* Error Alert */}
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-[#FADBD8] text-[#611530] flex items-center gap-2 text-xs sm:text-sm font-medium"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  {/* Signature Home CTA Submit Button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="inline-flex items-stretch bg-[#111212] border-2 border-[#111212] shadow-[4px_4px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all disabled:opacity-50 cursor-pointer select-none"
                    >
                      <span className="bg-[#00C2FF] text-[#111212] font-black px-3.5 py-2.5 flex items-center justify-center text-sm border-r-2 border-[#111212] font-mono">
                        &gt;&gt;
                      </span>
                      <span className="px-6 py-2.5 font-black text-xs sm:text-sm tracking-wider text-white uppercase inline-flex items-center gap-2">
                        {status === "loading" ? (
                          <>
                            <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>{t("Sending...", "Mengirim...")}</span>
                          </>
                        ) : (
                          <span>{t("Send Message", "Kirim Pesan")}</span>
                        )}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
