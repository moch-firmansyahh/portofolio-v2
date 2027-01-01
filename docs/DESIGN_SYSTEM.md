# Sistem Desain, Efek Global & Bilingual — `portofolio-firman-v2`

Dokumen ini merangkum identitas visual, tipografi, palet warna, efek interaktif global, sistem bahasa (`EN` / `ID`), serta aturan responsif.

---

## 1. Estetika & Bahasa Visual

Proyek ini mengusung gaya **Soft Figma Editorial + Blueprint** yang terinspirasi dari *Nudge Folio* (telah disatukan di `/`, `/about`, `/projects`, `/experience`, `/certificates`, `/playground`, dan `/contact`):

- **Background Grid Blueprint (`.bg-blueprint-grid`):** Latar putih `#FFFFFF` dengan garis grid `#E2E8F0` berukuran `56px × 56px` (didefinisikan di `src/app/globals.css`).
- **Tekstur Grain (`.bg-grain-texture`):** Alternatif titik-titik radial halus.
- **Figma Selection Frames & Handles:** Bingkai seleksi berwarna (`border-2 border-[#00C2FF]` / `#EAB308` / `#E11D5A`) dengan 4 corner handles persegi putih kecil (`w-2.5 h-2.5`) dan tag label kecil kiri atas — tanpa hard black shadow pada kartu/panel konten.
- **Flat Pastel Blocks & Sticky Notes:** Blok pastel datar (`#A8E5FF`, `#FBE5A2`, `#A9DFBF`, `#FADBD8`, `#FEF08A`, `#F6DCA0`, `#EDEDED`, `#F8F9FA`) tanpa border hitam tebal untuk kartu info, badge periode, tag skill, dan catatan miring.
- **Folder Tabs & Curving Notch:** Tab folder `#EDEDED → #111212` dengan dot bulat & curving SVG notch untuk katalog proyek (`/projects`) dan switcher mini-game (`/playground`).
- **Hard Shadow Sparingly (Khusus CTA Utama):** Shadow solid hitam (`shadow-[4px_4px_0px_#000]`) hanya dipakai secara hemat untuk tombol CTA signature `[ >> | LABEL ]` dan badge aksen melayang di Hero/Contact Banner.

---

## 2. Tipografi

Seluruh font dikonfigurasi di `src/app/layout.tsx` dan dipetakan di `src/app/globals.css`:

| Peran | Font | Sumber / CSS Variable | Utility Class | Catatan |
| :--- | :--- | :--- | :--- | :--- |
| **Display Titles** | `Flux Variable` | Lokal `public/FluxVariable.woff2` (`--font-flux`) | `.font-flux` | Weight `1000`, `uppercase`, line-height ketat (`0.80–0.88`), tracking negatif (`-0.025em` s/d `-0.03em`). Dipakai oleh `ModularTitle` & `ModularSubheading` (`src/components/ui/ModularTypography.tsx`). |
| **Body & Headings** | `Inter` | `next/font/google` (`--font-inter`) | `.font-sans` | Weights `400–800`. |
| **UI Mono & Metadata** | `DM Mono` | `next/font/google` (`--font-dm-mono`) | `.font-mono` | Weights `400, 500`. Untuk badge, tanggal, label tombol, angka penggaris, kode kredensial. |
| **Handwriting Notes** | `Just Me Again Down Here` | `next/font/google` (`--font-just-me`, di-alias ke `--font-caveat` dan `--font-handwriting`) | `.font-handwriting` atau inline `fontFamily: "var(--font-caveat), cursive"` | Untuk catatan aksen seperti `"my name is"`, `"about me!"`, `"it's me"`, `"solve first, code later."`. |

---

## 3. Palet Warna Inti

| Kelompok | Hex Utama | Penggunaan |
| :--- | :--- | :--- |
| **Ink / Netral Gelap** | `#111212`, `#0F172A`, `#171717` | Teks utama, border, hard shadow, kartu gelap |
| **Cyan / Aksentuasi Utama** | `#00C2FF`, `#38C6F4`, `#8DE5FA`, `#A4E5F8` | Active nav tab, selection box hero, metro-rail timeline, tombol CTA, band Skills 01 |
| **Yellow / Mustard** | `#EDB22E`, `#FFE600`, `#F5DDA1`, `#FCE196`, `#FFF275` | Sticky notes, banner "I DO" awal, kartu Kudos & Dev Log, band Skills 02, tombol copy email |
| **Mint / Emerald** | `#2FBC81`, `#10B981`, `#A1DFC5`, `#A9DFBF` | Status tersedia, karakter `LetsTalkSection`, badge Cloud & AI, band Skills 03 |
| **Magenta / Rose / Pink** | `#E11D5A`, `#F43F5E`, `#FADBD8`, `#FABED1` | Badge `BDG, IN`, Story selection box, `HazardBadge`, band Skills 04 |
| **Background / Border** | `#FFFFFF`, `#F8F9FA`, `#F1F5F9`, `#E2E8F0` | Permukaan dasar dan garis grid blueprint |

---

## 4. Komponen Efek Global & Layout

### `Preloader` (`src/components/layout/Preloader.tsx`)
- Overlay penuh di atas grid blueprint yang menjalankan animasi mengetik `"Hey There!"` → hapus → `"Welcome"` di dalam speech bubble cyan.
- Mengunci `document.body.style.overflow = "hidden"` selama animasi, lalu mengembalikannya ke `"unset"`.

### `GlobalCursor` (`src/components/effects/GlobalCursor.tsx`)
- Menampilkan lingkaran target + kapsul badge `"YOU"` yang mengikuti kursor dengan spring physics (`useMotionValue` + `useSpring`).
- Hanya aktif pada perangkat pointer halus (tidak muncul di perangkat sentuh `pointer: coarse`).
- **API Kontrol dari Komponen Lain:**
  - **Sembunyikan via atribut HTML:** tambahkan `data-hide-global-cursor="true"` pada elemen (CSS di `globals.css` juga memaksa `cursor: none !important`).
  - **Ganti warna via atribut HTML:** tambahkan `data-cursor-color="#HEX"`.
  - **Kontrol via Custom DOM Event:**
    ```ts
    window.dispatchEvent(new CustomEvent("toggle-global-cursor", { detail: { hide: true } }));
    window.dispatchEvent(new CustomEvent("set-global-cursor-color", { detail: { color: "#E11D5A" } }));
    ```

### `SmoothScroll` (`src/components/effects/SmoothScroll.tsx`)
- Menginisialisasi **Lenis** (`duration: 1.0`, `smoothWheel: true`) khusus desktop (`pointer: fine`).
- Di perangkat sentuh, Lenis tidak diaktifkan agar native scrolling tetap mulus.

### `MeasurementRuler` (`src/components/layout/MeasurementRuler.tsx`)
- Penggaris horizontal bergaya Figma dengan 350 tick (`major` tiap 100px, `medium` tiap 50px) yang bergeser halus mengikuti posisi X mouse (`delta * 0.12`).
- Mendukung prop `position="top"` (default, `border-b`) atau `position="bottom"` (digunakan oleh `Footer.tsx`, `border-t`).

### `Navbar` (`src/components/layout/Navbar.tsx`)
- Sticky top bar berisi 8 link navigasi dengan active state murni berdasarkan `pathname` (bukan scroll position), tombol switcher bahasa `EN | ID`, dan pill button `Contact` dengan ikon hati.
- Pada layar kecil, daftar tab navigasi bisa di-scroll horizontal sementara switcher bahasa dan tombol `Contact` tetap terlihat.

### `ScrollReveal` (`src/components/effects/ScrollReveal.tsx`)
- Wrapper animasi kemunculan berbasis `useInView` (`once: true`) dengan opsi `direction` (`up`/`down`/`left`/`right`/`none`), `blur`, `distance`, `delay`, `duration`.

---

## 5. Sistem Bilingual (`EN` / `ID`)

Diatur oleh `src/context/LanguageContext.tsx`:

- **Default:** `"EN"`.
- **Persistensi:** Disimpan di `localStorage` dengan key `"preferred_lang"` (nilai `"EN"` atau `"ID"`).
- **Cara Menggunakan di Client Component:**

```tsx
import { useLanguage } from "@/context/LanguageContext";

const { language, setLanguage, t } = useLanguage();
return <span>{t("Hello World", "Halo Dunia")}</span>;
```

> **Catatan:** Karena state bahasa dibaca dari `localStorage` di dalam `useEffect`, teks SSR awal menggunakan bahasa Inggris (`"EN"`) lalu menyesuaikan di client jika user sebelumnya memilih `"ID"`.

---

## 6. Aturan Responsif Penting

- **Sticky Folder Cards (`src/components/home/ProjectsSection.tsx`):**
  - Di desktop (`lg+`), lebar kartu `84vw` (`max-w-[2400px]`), `BASE_FONT` diskalakan dengan `clamp(11px, min(1.05vw, 1.95vh), 32px)`, dan seluruh elemen internal memakai satuan `em` agar proporsional di laptop maupun monitor besar.
  - Variabel CSS `--stack-top: calc(3.4em + 88px)` mengatur posisi pin sticky agar kartu berikutnya naik menimpa kartu sebelumnya.
  - Tab trapesium memakai `bottom-[calc(100%-1px)]` untuk menghilangkan garis subpixel di Windows.
- **Media Queries Terkunci (`.project-card-*` di `src/app/globals.css`):**
  - Berisi aturan responsif untuk `>= 1440px`, `1200–1439px` (laptop reference), `1024–1199px`, `768–1023px`, dan `< 768px`.
- **Scrollbar:** `html` memakai `scrollbar-gutter: stable` untuk mencegah layout shift saat modal atau preloader mengunci scroll.
