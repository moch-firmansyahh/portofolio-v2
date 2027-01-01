# Arsitektur Aplikasi — `portofolio-firman-v2`

Dokumen ini menjelaskan struktur teknis, dependensi, alur layout, pemetaan halaman ke komponen, API routes, serta konfigurasi keamanan Next.js.

---

## 1. Tech Stack & Dependencies (`package.json`)

| Paket | Versi | Peran |
| :--- | :--- | :--- |
| `next` | `16.3.2` | Framework utama (App Router, Server Components, API Route Handlers) |
| `react` / `react-dom` | `19.2.8` | UI library |
| `typescript` | `^5` | Type safety (`strict: true`) |
| `tailwindcss` / `@tailwindcss/postcss` | `^4` | Utility-first styling dengan blok `@theme` di `globals.css` |
| `@libsql/client` | `^0.18.0` | Client database Turso (libSQL / SQLite serverless) |
| `framer-motion` | `^13.1.1` | Engine animasi utama (scroll, spring physics, layout transitions, drag-and-drop) |
| `lenis` | `^1.3.26` | Smooth wheel scrolling khusus desktop (`pointer: fine`) |
| `lucide-react` | `^1.33.0` | Library ikon standar |
| `eslint` / `eslint-config-next` | `^9` / `16.3.2` | Linting (`eslint.config.mjs`) |

> **Catatan:** Paket tidak terpakai (`gsap`, `canvas-confetti`, `@types/canvas-confetti`, `clsx`, `tailwind-merge`) sudah dihapus dan `"name"` di `package.json` sudah diubah menjadi `"portofolio-firman-v2"`.

---

## 2. Struktur Direktori

```text
portofolio-firman-v2/
├── docs/                           # Dokumentasi proyek (file ini)
├── public/
│   ├── certificates/               # 16 gambar sertifikat asli (.png)
│   ├── projects/                   # 3 screenshot proyek (.png)
│   ├── FluxVariable.woff2          # Font display lokal (weight 1000)
│   ├── about-sketch.png            # Ilustrasi sketsa polaroid & inline avatar
│   ├── favicon.ico
│   └── icon.jpg
├── scripts/
│   ├── check-db.mjs                # Inspeksi tabel & sample data Turso
│   └── sync-cv-to-turso.mjs        # Sync data CV ke tabel Turso
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/route.ts    # POST handler form kontak (hardened + bilingual)
│   │   │   └── portfolio/route.ts  # GET handler data portfolio (allowlist + Cache-Control)
│   │   ├── about/page.tsx
│   │   ├── certificates/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── experience/page.tsx
│   │   ├── not-found.tsx           # Halaman 404 Soft Figma Editorial bilingual
│   │   ├── playground/page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── skills/page.tsx
│   │   ├── apple-icon.jpg
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx              # Root layout, fonts, metadata, global wrappers
│   │   └── page.tsx                # Home (/)
│   ├── components/
│   │   ├── about/                  # AboutSection, AboutBioSection, StorySection, WorkSection,
│   │   │                           # AnimatedCursorBadge
│   │   ├── certificates/           # CertificatesGallerySection
│   │   ├── contact/                # ContactHeroSection, ContactFormSection, ContactFAQSection
│   │   ├── effects/                # GlobalCursor, SmoothScroll
│   │   ├── experience/             # ExperienceHeroSection, ExperienceTimelineSection, ExperienceStickers
│   │   ├── home/                   # HomeSection, MobileHomeSection, HeroSection, AboutSection,
│   │   │                           # ProjectsSection, LetsTalkSection, ContactSection
│   │   ├── layout/                 # Navbar, Footer, MeasurementRuler, Preloader
│   │   ├── playground/             # PlaygroundContainer, PlaygroundHeroSection,
│   │   │                           # SnakeGame, TicTacToeGame
│   │   ├── projects/               # ProjectsCatalogSection, CaseStudyClient
│   │   ├── skills/                 # WhatIDoSection, ServicesSkillsSection, CoreCapabilitiesSection
│   │   └── ui/                     # ModularTypography, icons
│   ├── context/
│   │   └── LanguageContext.tsx     # State bahasa EN / ID (useSyncExternalStore + localStorage)
│   ├── data/
│   │   ├── certificatesData.ts     # Data statis 16 sertifikat
│   │   ├── portfolioData.ts        # Data statis profil, skills, proyek, pengalaman (fallback)
│   │   └── projectTranslations.ts  # Terjemahan EN untuk proyek (SimGizi, Voluntrip, Kontrakan Pa Iman)
│   ├── lib/
│   │   ├── experienceSort.ts       # Shared helper sortExperiences()
│   │   ├── turso.ts                # Server-only Turso libSQL client
│   │   └── url.ts                  # Sanitasi URL eksternal & image src
│   ├── services/
│   │   ├── contact.ts              # Client wrapper POST /api/contact
│   │   ├── portfolio.ts            # Client-safe API fetcher (+ fallback statis)
│   │   └── portfolioServer.ts      # Server-only Turso query layer (+ sanitasi & fallback)
│   └── types/
│       ├── contact.ts
│       ├── experience.ts
│       ├── profile.ts
│       ├── project.ts
│       └── skill.ts
├── .env.local                      # Variabel env lokal (gitignored, jangan pernah commit)
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

`*` Komponen `LetsTalkSection.tsx` dan `ContactSection.tsx` ada di kedua folder `src/components/home/` dan `src/components/about/` sebagai salinan terpisah.

---

## 3. Root Layout & Global Wrappers (`src/app/layout.tsx`)

### Metadata SEO

- `metadataBase`: diambil dari `process.env.NEXT_PUBLIC_SITE_URL` dengan fallback `https://mochfirmansyah.dev`.
- `title`: `"Moch. Firmansyah — Portfolio"`.
- `icons`: `/icon.jpg` dan `/favicon.ico`.
- `openGraph` (`locale: "id_ID"`) dan `twitter` (`summary_large_image`).
- `<html lang="id">` memuat 4 variabel CSS font: `--font-inter`, `--font-dm-mono`, `--font-just-me`, `--font-flux`.

### Urutan Wrapper Global

```text
<LanguageProvider>
  <Preloader />          # Greeting typewriter overlay (mengunci scroll sementara)
  <GlobalCursor />       # Custom follower badge "YOU" (desktop fine-pointer only)
  {children}             # Setiap page membungkus konten dengan <SmoothScroll>
</LanguageProvider>
```

### Perbedaan Chrome Antar Halaman

Sebagian besar halaman membungkus konten dengan `SmoothScroll` → `Navbar` → `MeasurementRuler position="top"` → `<main>` → `Footer` (yang merender `MeasurementRuler position="bottom"`). Pengecualian tunggal:

1. **`/` (`src/app/page.tsx`)** — Tidak merender `MeasurementRuler` di level page karena `HeroSection.tsx` memiliki ruler tape horizontal sendiri di bagian atas yang ikut ter-scroll.

---

## 4. Rincian Halaman & Komponen

### `/` — Home (`src/app/page.tsx`)
Merender `HomeSection` yang menyusun:
- `HeroSection`: Ruler tape parallax, live digital clock (`en-US`), cyan selection bounding box `"MOCH FIRMANSYAH"` (sticky note, corner handles, dan marquee blend-mode difference saat hover), floating badge `FULL STACK DEVELOPER` & `BDG, IN`, CTA ke `/contact`, dan auto re-fetch `getProfile()` saat tab `focus`.
- `home/AboutSection`: Divider garis pensil SVG (`ElectricLine`), kotak dashed `"what's up"`, headline dengan inline glyph, dan 4 badge skill beranimasi. Re-fetch `getProfile()` saat `focus`.
- `home/ProjectsSection`: Maksimal `MAX_PROJECTS = 3` proyek dalam bentuk **sticky stacking folder cards** dengan tema warna cyan, hitam, kuning (dan magenta cadangan). Re-fetch `getProjects()` saat `focus`.
- `home/LetsTalkSection`: Karakter blob hijau 4-lobus dengan mata melirik mengikuti kursor, kedip otomatis, dan hover marquee blend-mode.
- `home/ContactSection`: Banner grafis kuning/coklat dengan floating profile card dan tombol plak `"CONTACT"` ber-parallax + `HazardBadge` beranimasi. Re-fetch `getProfile()` saat `focus`.

### `/about` — About (`src/app/about/page.tsx`)
- `AboutSection`: Menyediakan **floating vertical navigation dock** (desktop/tablet, dynamic island yang melebar saat hover) dan **horizontal bottom pill** (mobile) dengan scroll spy untuk 3 bagian: `bio`, `story`, `experience`. Dock otomatis tersembunyi saat melewati `WorkSection`.
- `AboutBioSection`: Kotak seleksi kuning `"MAIN BIO"`, headline dengan inline avatar `/about-sketch.png`, sticky notes, dan foto polaroid.
- `StorySection`: Kotak seleksi magenta berisi 4 kartu prinsip engineering (seluruh teks hardcoded).
- `WorkSection`: Kotak seleksi cyan berisi 5 item timeline pengalaman (seluruh teks hardcoded).
- Diikuti `home/LetsTalkSection` dan `home/ContactSection` (sudah disatukan).

### `/skills` — Skills (`src/app/skills/page.tsx`)
- `WhatIDoSection`: Judul `"WHAT"`, banner `"I DO"` dengan 2 ikon geometris berputar dan siklus 4 warna tiap `1.5s`.
- `ServicesSkillsSection`: 4 band warna penuh (Cyan: Front-End Web Apps, Yellow: Backend & AI Engine, Mint: Database & Security, Rose: Dev Tools & Leadership) dengan transisi SVG lipatan tajam dan kipas (`FanBackground`) yang berputar mengikuti scroll (`useScroll` + `useTransform`).
- `CoreCapabilitiesSection`: Grid koordinat 4 kuadran dengan tag skill yang bisa di-drag (`dragConstraints` per kuadran).

### `/projects` & `/projects/[id]` — Projects & Case Study
- `/projects` (`force-dynamic`): SSR memanggil `getProjects()`, meneruskan ke `ProjectsCatalogSection` (grid 2 kolom folder tab dengan curving notch SVG). Catatan: `getProjectDate()` meng-override format tanggal untuk ID `voluntrip`, `simgizi`, dan `manajemen-kontrakan-pa-iman`.
- `/projects/[id]` (`force-dynamic`, `dynamicParams = true`, `revalidate = 0`): SSR memanggil `getProjectById(id)` (mencocokkan `id` atau slug dari `title`) → memanggil `notFound()` jika tidak ada → merender `CaseStudyClient` (breadcrumb, 3D tilt preview frame, 3 section konten, tech stack, metadata, sticky note draggable, dan navigator proyek lainnya).

### `/experience` — Experience (`src/app/experience/page.tsx`)
- `force-dynamic`, SSR memanggil `getExperiences()` (sudah terurut dari `sortExperiences()`).
- `ExperienceHeroSection`: Judul `EXPERIENCE` + **Metro Career Jump Bar** (jalur stasiun horizontal kronologis dengan preview bar & klik smooth-scroll ke kartu pengalaman terkait, terhubung lewat event `"experience-jump-to"`).
- `ExperienceTimelineSection`: Filter `ALL` / `WORK` / `CAMPUS`, metro-rail connector cyan dengan animasi pulsa cahaya, tombol `Kudos` dengan partikel melayang, serta foldout `"Dev Log (Behind the Scenes)"` yang mengambil data dari map lokal `SECRET_DEV_LOGS` & `MILESTONE_HIGHLIGHTS`.
- `ExperienceStickers`: Papan stiker die-cut drag-and-drop (`DEFAULT_STICKERS`) + tool stempel kustom (`STAR`, `TURBO`, `COFFEE`, `FIRE`, `BUG`, `LOVE`), acak posisi, dan reset papan.

### `/certificates` — Certificates (`src/app/certificates/page.tsx`)
- Static prerendered, data berasal langsung dari `src/data/certificatesData.ts` (16 sertifikat).
- `CertificatesGallerySection`: Filter kategori (`all`, `cloud-ai`, `security`, `workshop`) dengan penghitung jumlah, grid 3 kolom, dan modal lightbox detail kredensial (copy Credential ID + tombol verifikasi eksternal).

### `/playground` — Playground (`src/app/playground/page.tsx`)
- `PlaygroundContainer`: Mengatur tab aktif (`snake`, `tictactoe`).
- `PlaygroundHeroSection`: Judul `PLAYGROUND`.
- 2 mini-game client-side: `SnakeGame.tsx` dan `TicTacToeGame.tsx`.

### `/contact` — Contact (`src/app/contact/page.tsx`)
- `force-dynamic`, SSR memanggil `getProfile()`.
- `ContactHeroSection`: Judul `CONTACT`, live clock zona waktu `Asia/Jakarta` (WIB / UTC+7), tombol salin email (nilai email **hardcoded** di komponen ini).
- `ContactFormSection`: Menerima props dari `profile`, menampilkan tombol preset topik, field honeypot `botField` tersembunyi, pengiriman via `sendContactMessage()` ke `POST /api/contact`, serta tautan sosial.
- `ContactFAQSection`: Accordion 4 pertanyaan umum (`FAQS` hardcoded).

---

## 5. API Routes

### `GET /api/portfolio` (`src/app/api/portfolio/route.ts`)

- Memanggil langsung `src/services/portfolioServer.ts` (tanpa duplikasi query Turso).
- Parameter query opsional `?type=`: hanya menerima `"projects" | "skills" | "profile" | "experiences"`. Nilai di luar allowlist dikembalikan `400 Bad Request`.
- Tanpa `type` → mengembalikan `{ projects, skills, profile, experiences }` via `Promise.all` (field `phone` pada `profile` dihilangkan dari response publik).
- Semua respons sukses dilengkapi header `Cache-Control: public, s-maxage=60, stale-while-revalidate=300`.
- Bila `turso` bernilai `null`, tabel kosong, atau terjadi error query, otomatis fallback ke konstanta statis di `src/data/portfolioData.ts`.

### `POST /api/contact` (`src/app/api/contact/route.ts`)

Alur pemrosesan berurutan:
1. **Validasi Content-Type & Ukuran:** Memastikan `Content-Type` mengandung `application/json` (415) dan `Content-Length <= 16 KB` (413).
2. **Rate Limiter (in-memory bounded):** Memprioritaskan `x-vercel-forwarded-for`, lalu `x-real-ip`, lalu `x-forwarded-for`, lalu fallback `unknown:<ua>`. Dibatasi `MAX_RATE_LIMIT_ENTRIES = 1000` dengan pruning otomatis. Batas: `4` request / `10 menit` → HTTP `429`.
3. **Parse JSON:** Wajib berupa plain object (bukan `null`/array); bila rusak → HTTP `400`.
4. **Honeypot Check:** Bila `botField` terisi → log panjang string saja (`botFieldLength`, tanpa nilai mentah) dan kembalikan respons palsu HTTP `200`.
5. **Sanitasi & Validasi Server-Side (EN/ID via `body.language`):**
   - Menghapus karakter kontrol ASCII pada input satu baris (`name`, `email`, `subject`) dan byte kontrol tidak aman pada `message`.
   - `name`: wajib, `2–100` karakter.
   - `email`: wajib, cocok `EMAIL_REGEX`, maks `120` karakter.
   - `subject`: opsional, maks `150` karakter.
   - `message`: wajib, `5–3000` karakter.
6. **Database Insert & Forward Email:** Menyimpan ke Turso (`INSERT INTO messages ...`) jika terkonfigurasi **dan** meneruskan notifikasi email ke Gmail via Resend REST API (`src/lib/email.ts`, dengan `reply_to` ke email pengirim) jika `RESEND_API_KEY` terpasang. Minimal satu channel (`dbSaved` atau `emailSent`) harus berhasil.

---

## 6. Konfigurasi Next.js & Security Headers (`next.config.ts`)

### Allowed Image Remote Patterns
- `https://images.unsplash.com`
- `https://opengraph.githubassets.com`

### HTTP Security Headers (diterapkan ke `/(.*)`)
- `X-Frame-Options: SAMEORIGIN`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-XSS-Protection: 0`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `Content-Security-Policy`: `default-src 'self'`, `script-src` tanpa `unsafe-eval` di produksi, allowlist gambar Unsplash & GitHub OG, `object-src 'none'`, `frame-ancestors 'self'`, `base-uri 'self'`, `form-action 'self'`.
