import type { Metadata } from "next";
import { Inter, DM_Mono, Just_Me_Again_Down_Here } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const flux = localFont({
  src: "../../public/FluxVariable.woff2",
  variable: "--font-flux",
  display: "swap",
  weight: "1000",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const justMe = Just_Me_Again_Down_Here({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-just-me",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://mochfirmansyah.dev"
  ),
  title: "Moch. Firmansyah — Portfolio",
  description:
    "Portfolio of Moch. Firmansyah — Full Stack Developer & Security Enthusiast specializing in React, Next.js, TypeScript, Node.js, Tailwind CSS, and secure web architectures.",
  icons: {
    icon: [
      { url: "/icon.jpg" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.jpg",
  },
  keywords: [
    "Moch. Firmansyah",
    "Full Stack Developer",
    "Cyber Security Enthusiast",
    "React Developer",
    "Next.js Portfolio",
    "TypeScript",
    "Tailwind CSS",
    "Web Developer Indonesia",
    "Telkom University",
  ],
  authors: [{ name: "Moch. Firmansyah" }],
  creator: "Moch. Firmansyah",
  openGraph: {
    title: "Moch. Firmansyah — Portfolio",
    description:
      "Crafting visually refined, high-performance, and secure web experiences with modern React, Next.js, and fluid animations.",
    type: "website",
    locale: "id_ID",
    siteName: "Moch. Firmansyah Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moch. Firmansyah — Portfolio",
    description:
      "Full Stack Developer & Security Enthusiast crafting refined, scalable, and secure web applications.",
  },
};

import GlobalCursor from "@/components/effects/GlobalCursor";
import Preloader from "@/components/layout/Preloader";
import { LanguageProvider } from "@/context/LanguageContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${dmMono.variable} ${justMe.variable} ${flux.variable}`}>
      <body className="min-h-screen bg-white text-[#111212] font-sans antialiased selection:bg-[#F7EAE5] selection:text-[#B5654A] overflow-x-hidden w-full relative">
        <LanguageProvider>
          <Preloader />
          <GlobalCursor />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
