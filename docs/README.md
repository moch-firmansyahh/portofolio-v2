# Dokumentasi Proyek — `portofolio-firman-v2`

Dokumentasi ini berfungsi sebagai **master context** untuk website portfolio pribadi **Moch. Firmansyah** (mahasiswa Informatika Universitas Telkom & Full Stack Developer). Gunakan file-file di folder `docs/` ini sebagai acuan cepat saat melakukan pembaruan konten, fitur, styling, maupun struktur database.

---

## Ringkasan Cepat (Quick Facts)

| Aspek | Detail |
| :--- | :--- |
| **Pemilik** | Moch. Firmansyah (`Firman`) — Full Stack Developer, Bandung/Sumedang, Indonesia |
| **Framework** | Next.js `16.3.2` (App Router) + React `19.2.8` |
| **Bahasa** | TypeScript `5` (`strict: true`, path alias `@/*` → `./src/*`) |
| **Styling** | Tailwind CSS `v4` (`@tailwindcss/postcss`) + CSS custom utilities di `src/app/globals.css` |
| **Database** | Turso (libSQL / SQLite serverless via `@libsql/client`) + static fallback di `src/data/portfolioData.ts` |
| **Animasi & Scroll** | Framer Motion `13.1.1` + Lenis `1.3.26` (smooth scroll desktop only) |
| **Ikon** | Lucide React `1.33.0` + custom SVG (`src/components/ui/icons.tsx` — `GithubIcon`) |
| **Bilingual (i18n)** | Context-based `EN` / `ID` via `useSyncExternalStore` (`src/context/LanguageContext.tsx`, tersimpan di `localStorage`) + `src/data/projectTranslations.ts` |
| **Deployment Target** | Vercel (metadata fallback `https://mochfirmansyah.dev`) |
| **Nama Paket** | `portofolio-firman-v2` di `package.json` |

---

## Perintah Penting (Commands)

### Pengembangan & Build

```bash
npm run dev      # Menjalankan dev server di http://localhost:3000
npm run build    # Build produksi Next.js
npm run start    # Menjalankan hasil build produksi
npm run lint     # Menjalankan ESLint (eslint-config-next)
```

### Utilitas Database Turso

Pastikan variabel `TURSO_DATABASE_URL` dan `TURSO_AUTH_TOKEN` sudah tersedia di `.env.local`:

```bash
# Inspeksi daftar tabel, kolom, jumlah baris, dan sample data di Turso
node --env-file=.env.local scripts/check-db.mjs

# Sinkronisasi data CV (profile, experiences, projects, skills) ke Turso
# PERINGATAN: Menghapus & mengisi ulang tabel experiences, projects, dan skills
node --env-file=.env.local scripts/sync-cv-to-turso.mjs
```

---

## Peta Rute Halaman

| Rute | File | Mode Rendering | Sumber Data Utama | Deskripsi Singkat |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | ISR (`60s`) | Server Turso → fallback | Landing page: Hero, About intro, Featured Projects (maks 3 sticky cards), Let's Talk, Contact banner |
| `/about` | `src/app/about/page.tsx` | Static | Hardcoded di komponen | Main Bio, prinsip engineering (Story), timeline pengalaman, floating vertical dock |
| `/skills` | `src/app/skills/page.tsx` | Static | Hardcoded di komponen | Hero "What I Do", 4 band kategori dengan animasi kipas scroll-driven, 4 kuadran draggable tags |
| `/projects` | `src/app/projects/page.tsx` | ISR (`60s`) | `getProjectsServer()` (Turso → fallback) | Katalog proyek 2 kolom bergaya folder tab |
| `/projects/[id]` | `src/app/projects/[id]/page.tsx` | ISR (`60s`) | `getProjectByIdServer()` + `getProjectsServer()` | Studi kasus detail proyek dengan 3D tilt preview & navigator proyek lain |
| `/experience` | `src/app/experience/page.tsx` | ISR (`60s`) | `getExperiencesServer()` + override lokal | Hero + interactive career jump bar, timeline filterable (`ALL`/`WORK`/`CAMPUS`), papan stiker drag-and-drop |
| `/certificates` | `src/app/certificates/page.tsx` | Static | `src/data/certificatesData.ts` | Galeri 16 sertifikat (limit awal 6 + Show More) dengan filter kategori & modal lightbox verifikasi kredensial |
| `/playground` | `src/app/playground/page.tsx` | Static | Client-only | Arcade 2 mini-game (Snake, Tic-Tac-Toe) |
| `/contact` | `src/app/contact/page.tsx` | ISR (`60s`) | `getProfileServer()` + `POST /api/contact` | Hero + live clock WIB, form pesan tervalidasi ke Turso + Resend Gmail, channel sosial, FAQ accordion |
| `404` | `src/app/not-found.tsx` | Client / Fallback | — | Halaman 404 Soft Figma Editorial bilingual (EN/ID) |

### API Endpoints

| Endpoint | File | Fungsi |
| :--- | :--- | :--- |
| `GET /api/portfolio` | `src/app/api/portfolio/route.ts` | Mengambil data `projects`, `skills`, `profile`, `experiences` (mendukung `?type=...`) |
| `POST /api/contact` | `src/app/api/contact/route.ts` | Validasi, honeypot, rate limit IP, dan penyimpanan pesan ke tabel Turso `messages` |

---

## Indeks Dokumentasi

| Dokumen | Isi |
| :--- | :--- |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Tech stack, struktur direktori lengkap, root layout, rincian halaman & komponen, API routes, security headers, dan shared audio engine |
| [DATA_AND_DATABASE.md](./DATA_AND_DATABASE.md) | Environment variables, alur hybrid data fetching, skema tabel Turso, **Source of Truth Matrix**, TypeScript interfaces, dan utility scripts |
| [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) | Estetika Neo-Brutalist / Figma Blueprint, tipografi (`Flux Variable`, `Inter`, `DM Mono`, `Just Me Again Down Here`), palet warna, efek global (`Preloader`, `GlobalCursor`, `SmoothScroll`, `MeasurementRuler`), bilingual `EN`/`ID`, dan aturan responsif |
| [UPDATE_GUIDE.md](./UPDATE_GUIDE.md) | Checklist praktis untuk menambah/mengedit proyek, pengalaman, skills, sertifikat, profil, section duplikat, game playground, serta daftar **known pitfalls & technical debt** |
