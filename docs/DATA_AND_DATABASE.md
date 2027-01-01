# Data, Database Turso & Sumber Kebenaran — `portofolio-firman-v2`

Dokumen ini memetakan environment variables, alur data hybrid (Turso + static fallback), skema tabel database, matriks sumber kebenaran (*Source of Truth*), tipe TypeScript, dan utility scripts.

---

## 1. Environment Variables

> **Keamanan:** Jangan pernah menuliskan, menyalin, atau meng-commit nilai rahasia dari `.env.local` ke dokumentasi atau repositori.

| Nama Variabel | Scope | Wajib? | Kegunaan |
| :--- | :--- | :--- | :--- |
| `TURSO_DATABASE_URL` | Server-only | Opsional (jika kosong, otomatis fallback ke static data) | URL koneksi database Turso (`libsql://...`), dibaca di `src/lib/turso.ts` dan `scripts/*.mjs` |
| `TURSO_AUTH_TOKEN` | Server-only | Wajib jika memakai Turso remote | Token autentikasi Turso, dibaca di `src/lib/turso.ts` dan `scripts/*.mjs` |
| `RESEND_API_KEY` | Server-only | Opsional (aktif jika diset) | API key Resend untuk meneruskan pesan form `/contact` ke Gmail via `src/lib/email.ts` |
| `CONTACT_TO_EMAIL` | Server-only | Opsional | Email tujuan notifikasi `/contact` (default `PERSONAL_INFO.email`) |
| `RESEND_FROM_EMAIL` | Server-only | Opsional | Alamat pengirim Resend (default `Portfolio Contact <onboarding@resend.dev>`) |
| `NEXT_PUBLIC_SITE_URL` | Public / Build | Opsional | Base URL untuk `metadataBase` SEO di `src/app/layout.tsx` (default `https://mochfirmansyah.dev`) |

---

## 2. Pola Hybrid Data Fetching

`src/lib/turso.ts` memastikan client libSQL hanya diinisialisasi di sisi server:

```ts
const isServer = typeof window === "undefined";
export const turso: Client | null =
  isServer && url ? createClient({ url, authToken }) : null;
```

Alur pengambilan data dipisahkan secara ketat antara server dan client:

1. **Server-only (`src/services/portfolioServer.ts`)** — Dipanggil oleh Server Components (`/projects`, `/projects/[id]`, `/experience`, `/contact`) dan `GET /api/portfolio`:
   - Memakai `turso` dari `src/lib/turso.ts` (tidak pernah masuk bundle client).
   - Melakukan sanitasi URL (`sanitizeExternalUrl`) & gambar (`sanitizeImageSrc`) lewat `src/lib/url.ts`.
   - Menghilangkan field `phone` dari profil publik.
   - Membungkus `decodeURIComponent(id)` dengan `try/catch` agar slug malformed menghasilkan 404.
   - Jika `turso === null`, baris kosong, atau query gagal → fallback ke konstanta `STATIC_*` di `src/data/portfolioData.ts`.
2. **Client-safe (`src/services/portfolio.ts`)** — Dipanggil oleh Client Components (`MobileHomeSection`, `home/ProjectsSection`, `home/ContactSection`):
   - `fetch("/api/portfolio?type=...")` tanpa mengimpor `src/lib/turso.ts` atau `@libsql/client`.
   - Jika gagal atau array kosong → fallback ke `STATIC_*` (tanpa `phone`).
3. **Pengurutan Pengalaman (`src/lib/experienceSort.ts`):**
   - Dipakai bersama oleh server & client.
   - Memecah string `period` dengan regex separator (`-`, `–`, `—`, `/`, `to`, `s/d`, `sampai`, `until`).
   - Kata kunci `"present"`, `"sekarang"`, `"current"`, `"saat ini"`, `"now"`, `"skrg"` mendapat skor `999999` agar selalu berada paling atas.
   - Mendukung nama bulan bahasa Indonesia maupun Inggris (`MONTH_NAMES_MAP`).
   - Diurutkan menurun berdasarkan tanggal selesai (`end`), lalu tanggal mulai (`start`).
4. **Pengurutan Kategori Skill (`getSkillCategories`):**
   - Mengelompokkan baris `skills` berdasarkan kolom `category`, lalu mengurutkan sesuai `predefinedOrder` (9 kategori):
     1. `Front-End Web Development`
     2. `Back-End Development`
     3. `Programming Languages`
     4. `Database & Storage`
     5. `Authentication & Security`
     6. `Deployment & Testing`
     7. `Developer Tools`
     8. `Soft Skills & Professional`
     9. `Achievements & Certifications`
   - Kategori lain di luar daftar tersebut tetap ditampilkan di bagian akhir.

---

## 3. Skema Tabel Database Turso (SQLite / libSQL)

Skema berikut disimpulkan dari query di `src/services/portfolio.ts`, `src/app/api/portfolio/route.ts`, `src/app/api/contact/route.ts`, dan `scripts/sync-cv-to-turso.mjs`. Untuk melihat skema live aktual, jalankan `node --env-file=.env.local scripts/check-db.mjs`.

### Tabel `profile` (1 baris, `id = 1`)

| Kolom | Keterangan |
| :--- | :--- |
| `id` | Primary key (`1` pada upsert sync) |
| `name`, `short_name` | Nama lengkap dan panggilan |
| `role`, `tagline` | Peran utama & slogan |
| `headline`, `subheadline` | Judul & subjudul profil |
| `about`, `bio` | Ringkasan singkat dan bio Markdown |
| `status`, `location` | Status ketersediaan & lokasi |
| `email`, `phone`, `avatar`, `resume_url` | Info kontak & aset |
| `social_links` | **JSON string**: `{ github, linkedin, portfolio, instagram, tiktok }` |

### Tabel `projects`

| Kolom | Keterangan |
| :--- | :--- |
| `id` | Slug unik (mis. `"simgizi"`, `"voluntrip"`, `"manajemen-kontrakan-pa-iman"`) |
| `title`, `subtitle`, `category` | Identitas & kategori proyek |
| `image` | Path lokal (`/projects/*.png`) atau URL remote |
| `description`, `long_description` | Deskripsi singkat & studi kasus lengkap |
| `tags` | **JSON string** array (`string[]`) |
| `metrics`, `year` | Sorotan metrik & tahun |
| `demo_url`, `github_url` | Link live demo & repositori |
| `highlights` | **JSON string** array (`string[]`) |
| `featured` | Integer boolean (`1` / `0`) |

> **Catatan:** Field `date` ada pada tipe `Project` dan di-map oleh `src/services/portfolio.ts`, tetapi belum disimpan oleh `scripts/sync-cv-to-turso.mjs` dan belum di-map di `src/app/api/portfolio/route.ts`.

### Tabel `experiences`

| Kolom | Keterangan |
| :--- | :--- |
| `id` | Primary key |
| `period` | String rentang waktu (dipakai oleh `sortExperiences`) |
| `role`, `company`, `location` | Jabatan, instansi, dan lokasi |
| `description` | Deskripsi peran |
| `technologies` | **JSON string** array (`string[]`) |

> **Catatan:** Properti `type` (`"Work"` / `"Organization"`) ada pada `src/data/portfolioData.ts`, tetapi belum di-insert di `scripts/sync-cv-to-turso.mjs` dan belum di-map dari query Turso. Oleh karena itu `ExperienceTimelineSection.tsx` mendeteksi kategori `"WORK"` dengan mengecek apakah `company` mengandung `"reacteev"` atau `type === "work"`.

### Tabel `skills`

| Kolom | Keterangan |
| :--- | :--- |
| `id` | Primary key |
| `name`, `category`, `level` | Nama keahlian/sertifikasi, nama kategori, dan level |
| `percent`, `logo` | Opsional (saat ini di-set `null` oleh sync script) |
| `highlight` | Integer boolean (`1` / `0`) |
| `issuer`, `issue_date`, `credential_id` | Metadata opsional khusus kategori sertifikasi/pencapaian |

### Tabel `messages`

| Kolom | Keterangan |
| :--- | :--- |
| `name` | Nama pengirim (`2–100` karakter) |
| `email` | Email pengirim (maks `120` karakter) |
| `subject` | Subjek pesan atau `null` (maks `150` karakter) |
| `message` | Isi pesan (`5–3000` karakter) |
| `status` | Di-insert otomatis sebagai `'unread'` |

---

## 4. Peta Sumber Data Sebenarnya (Source of Truth Matrix)

Tidak semua konten sudah ditarik dari Turso. Gunakan tabel ini agar tahu persis file mana yang perlu diubah:

| Halaman / Fitur | Turso + `portfolioData.ts` | `certificatesData.ts` | Hardcoded di Komponen |
| :--- | :---: | :---: | :--- |
| `/` Hero & About intro | ✅ `profile` | — | Teks headline, sticky notes, badge `FULL STACK DEVELOPER` / `BDG, IN` di `home/HeroSection.tsx` & `home/AboutSection.tsx` |
| `/` Featured Projects | ✅ `projects` (maks 3) | — | Array warna `THEMES` di `home/ProjectsSection.tsx` |
| `/` Contact Banner | ✅ `profile` (`shortName`) | — | Copy bio singkat & avatar `"F"` di `home/ContactSection.tsx` |
| `/about` Bio, Story, Work | — | — | **100% hardcoded** di `AboutBioSection.tsx`, `StorySection.tsx`, `WorkSection.tsx` |
| `/skills` | — | — | **100% hardcoded** di `WhatIDoSection.tsx`, `ServicesSkillsSection.tsx`, `CoreCapabilitiesSection.tsx` (belum memakai `getSkillCategories()`) |
| `/projects` & `/projects/[id]` | ✅ `projects` | — | Override tanggal spesifik di `getProjectDate()` (`ProjectsCatalogSection.tsx`) |
| `/experience` List Dasar | ✅ `experiences` | — | Override bilingual (`getLocalizedExperienceData`), `SECRET_DEV_LOGS`, `MILESTONE_HIGHLIGHTS`, `getExperienceTheme`, `DEFAULT_STICKERS` |
| `/certificates` | — | ✅ 16 sertifikat | — |
| `/contact` Form & Sosmed | ✅ `profile` (props) | — | `email` di `ContactHeroSection.tsx`, default props di `ContactFormSection.tsx`, `TOPIC_PRESETS`, `FAQS` di `ContactFAQSection.tsx` |
| `/contact` Kirim Pesan | ✅ Write ke `messages` | — | — |
| SEO Metadata | — | — | Hardcoded di `src/app/layout.tsx` & masing-masing `page.tsx` |

---

## 5. TypeScript Interfaces

| File | Interface Utama |
| :--- | :--- |
| `src/types/project.ts` | `Project` (`id`, `title`, `subtitle`, `category`, `image`, `description`, `longDescription`, `tags`, `metrics?`, `year`, `date?`, `demoUrl`, `githubUrl`, `highlights?`, `featured?`) |
| `src/types/skill.ts` | `Skill`, `SkillCategory` |
| `src/types/experience.ts` | `ExperienceItem` (`id?`, `period`, `role`, `company`, `location`, `description`, `technologies?`, `type?`) |
| `src/types/profile.ts` | `SocialLinks`, `StatItem`, `PersonalInfo` |
| `src/types/contact.ts` | `ContactMessagePayload` (termasuk `botField?`), `ContactApiResponse` |
| `src/data/certificatesData.ts` | `Certificate` (`category`: `"cloud-ai" \| "security" \| "workshop"`, `iconType`, `issueDateEn/Id`, `descriptionEn/Id`, `credentialId`, `credentialUrl`, `image`, dll.) |

---

## 6. Utility Scripts (`scripts/`)

| Script | Cara Menjalankan | Fungsi & Catatan |
| :--- | :--- | :--- |
| `scripts/check-db.mjs` | `node --env-file=.env.local scripts/check-db.mjs` | Menampilkan daftar tabel non-internal, kolom (`PRAGMA table_info`), jumlah baris, dan 2 sample baris tiap tabel |
| `scripts/sync-cv-to-turso.mjs` | `node --env-file=.env.local scripts/sync-cv-to-turso.mjs` | Melakukan `UPSERT` (`id = 1`) pada `profile`, lalu `DELETE FROM` dan `INSERT` ulang untuk `experiences`, `projects`, dan `skills` |
