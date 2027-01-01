# Panduan Update & Known Pitfalls — `portofolio-firman-v2`

Gunakan checklist di dokumen ini setiap kali ingin mengubah konten atau menambah fitur agar tidak ada bagian duplikat/hardcoded yang terlewat.

---

## 1. Checklist Update Konten

### A. Menambah atau Mengedit Proyek

1. Tambahkan screenshot proyek ke `public/projects/<slug>.png` (rasio ideal 16:10 / 5:3).
2. Update array `PROJECTS` di `src/data/portfolioData.ts` (fallback statis).
3. Update array `projects` di `scripts/sync-cv-to-turso.mjs`, lalu jalankan:
   ```bash
   node --env-file=.env.local scripts/sync-cv-to-turso.mjs
   ```
4. Jika ingin menampilkan tanggal kustom tertentu di halaman `/projects`, tambahkan kondisi ID pada fungsi `getProjectDate()` di `src/components/projects/ProjectsCatalogSection.tsx`.
5. **Perhatikan batas Beranda:** `src/components/home/ProjectsSection.tsx` membatasi tampilan dengan `MAX_PROJECTS = 3` (array warna `THEMES` berisi 4 tema).

---

### B. Menambah atau Mengedit Pengalaman (Experience)

1. Update array `EXPERIENCES` di `src/data/portfolioData.ts`.
2. Update array `experiences` di `scripts/sync-cv-to-turso.mjs`, lalu jalankan sync ke Turso.
3. Update pemetaan tambahan di `src/components/experience/ExperienceTimelineSection.tsx`:
   - `getLocalizedExperienceData(exp)` (teks EN/ID untuk role, period, description)
   - `SECRET_DEV_LOGS` (catatan dapur saat drawer dibuka)
   - `MILESTONE_HIGHLIGHTS` (poin capaian)
   - `getExperienceTheme()` & `getCompanyIcon()` (warna badge, status, dan ikon)
4. **Jangan lupa sinkronkan halaman `/about`:** Timeline di `src/components/about/WorkSection.tsx` saat ini **hardcoded** dan tidak membaca dari Turso.

---

### C. Menambah atau Mengedit Skills

1. **Untuk tampilan visual halaman `/skills` saat ini:**
   - Edit 4 band layanan & `FolderTabItem` langsung di `src/components/skills/ServicesSkillsSection.tsx`.
   - Edit tag draggable di 4 kuadran pada `src/components/skills/CoreCapabilitiesSection.tsx`.
2. **Untuk menjaga konsistensi data API / Turso:**
   - Update `SKILL_CATEGORIES` di `src/data/portfolioData.ts`.
   - Update `skillsList` di `scripts/sync-cv-to-turso.mjs`, lalu jalankan sync.

---

### D. Menambah atau Mengedit Sertifikat

1. Simpan gambar sertifikat asli (`.png`) di `public/certificates/<nama-file>.png`.
2. Tambahkan entry baru ke `CERTIFICATES_DATA` di `src/data/certificatesData.ts`.
   - Pilih `category`: `"cloud-ai" | "security" | "workshop"`.
   - Pilih `iconType`: `"trophy" | "cloud" | "sparkles" | "shield" | "code" | "database" | "terminal"`.
   - Isi `issueDateEn`/`issueDateId`, `descriptionEn`/`descriptionId`, `credentialId`, `credentialUrl`, dan `skills[]`.
3. Halaman `/certificates` tidak memakai Turso dan akan langsung menampilkan perubahan.
   - *(Tidak perlu menjalankan `scripts/generate_certificates.js` karena script tersebut adalah generator SVG legacy.)*

---

### E. Mengubah Profil, Bio, Email, atau Link Sosial Media

1. Update `PERSONAL_INFO` di `src/data/portfolioData.ts`.
2. Update `profileData` di `scripts/sync-cv-to-turso.mjs`, lalu jalankan sync ke Turso.
3. Periksa juga lokasi yang masih **hardcoded**:
   - `src/app/layout.tsx` (metadata SEO, title, description, keywords)
   - `src/components/home/HeroSection.tsx` (nama display, sticky notes, badge peran/kota, headline)
   - `src/components/home/AboutSection.tsx` (headline intro & 4 skill badge)
   - `src/components/about/AboutBioSection.tsx` & `src/components/about/StorySection.tsx` (seluruh bio & filosofi)
   - `src/components/contact/ContactHeroSection.tsx` (variabel `email` hardcoded)
   - `src/components/contact/ContactFormSection.tsx` (default props untuk email, phone, sosmed)
   - `src/components/contact/ContactFAQSection.tsx` (array `FAQS`)

---

### F. Mengubah Section "Let's Talk" atau Banner "Contact"

Kedua section ini sekarang sudah disatukan di satu lokasi saja:
- `src/components/home/LetsTalkSection.tsx`
- `src/components/home/ContactSection.tsx`

Perubahan di file tersebut otomatis berlaku di `/`, `/about`, `/skills`, `/projects/[id]`, `/experience`, `/certificates`, dan `/playground`.

---

### G. Menambah Mini-Game Baru di `/playground`

1. Buat komponen baru di `src/components/playground/<NamaGame>.tsx`.
2. Tambahkan item baru ke type `GameTab`, array `GAMES`, dan blok `AnimatePresence` di `src/components/playground/PlaygroundContainer.tsx`.

---

## 2. Known Pitfalls & Technical Debt

Daftar hal yang perlu diketahui sebelum melakukan refactor atau pengembangan lanjutan:

1. ~~Duplikasi Komponen `home/` vs `about/`~~ *(Sudah disatukan ke `src/components/home/`).*
2. ~~Duplikasi Logika Query & Sorting~~ *(Sudah dipisahkan ke `src/lib/experienceSort.ts`, `src/services/portfolioServer.ts`, dan `src/services/portfolio.ts`; `/api/portfolio` memakai `portfolioServer.ts` dan sudah mem-map `date` pada proyek serta `type` pada pengalaman).*
3. **Halaman `/skills` Belum Dinamis:** `ServicesSkillsSection` dan `CoreCapabilitiesSection` belum terhubung ke `getSkillCategories()`.
4. **Inkonsistensi Username GitHub:** `mochfirmansyahh` (profil & `simgizi`, serta default `ContactFormSection.tsx` via `PERSONAL_INFO`) vs `moch-firmansyahh` (`voluntrip`, `manajemen-kost-v2`). Pastikan handle repo GitHub yang aktif sebelum mengubah kedua URL tersebut.
5. **Rate Limiter `/api/contact` Berbasis In-Memory `Map`:** Sudah dibatasi `MAX_RATE_LIMIT_ENTRIES = 1000` dengan pruning otomatis, namun tetap tidak persisten antar cold start atau lintas instance serverless. Untuk skala produksi tinggi, pertimbangkan store eksternal (mis. Redis/Upstash).
6. ~~Inkonsistensi Footer di `/skills`~~ *(Sudah diseragamkan memakai `<Footer />`).*
7. ~~Stub `/measure`, `generate_certificates.js`, dependencies tidak terpakai, dan `"name": "temp-app"`~~ *(Sudah dibersihkan).*
