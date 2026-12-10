# Audit UAS — SportMate

Pemeriksaan memakai Chrome headless + axe-core (WCAG 2.1 A/AA) pada build produksi
(`npm run build` → `vite preview`), 10–12 Desember 2026.

## A. Verifikasi syarat wajib

| # | Syarat | Status | Bukti |
|---|---|---|---|
| 1 | Vue 3 + Composition API | ✅ | `package.json` (`vue ^3.5`), semua SFC memakai `<script setup>` + `ref`/`reactive`/`computed` |
| 2 | Tailwind CSS | ✅ | `@tailwindcss/vite` di `vite.config.js`, `@import "tailwindcss"` di `src/style.css`, token di `tailwind.config.js` via `@config` |
| 3 | Vue Router, min. 5 halaman | ✅ | `src/router/index.js` — 5 route + redirect 404 (`/`, `/tentang`, `/cari-lawan`, `/detail/:id`, `/kontak`) |
| 4 | Min. 8 komponen terpisah | ✅ | 9 komponen di `src/components/` + 5 halaman di `src/pages/` |
| 5 | Navbar berfungsi | ✅ | `AppHeader.vue`: `RouterLink`, status aktif (`aria-current`), menu mobile dengan `aria-expanded` + Escape |
| 6 | Responsif mobile/tablet/desktop | ✅ | Diuji 320/360/390/768/1024/1440/1920 px → 0 px overflow horizontal |
| 7 | Min. 2 fitur interaktif | ✅ | Pencarian + filter (`ExplorePage`), modal pendaftaran (`JoinModal`), form kontak (`ContactPage`), FAQ accordion |
| 8 | Min. 3 gambar/ikon | ✅ | 10 gambar WebP lokal di `public/assets/images/` + ikon Font Awesome |
| 9 | Layout Flex/Grid Tailwind, tanpa `<table>` | ✅ | 0 elemen `<table>` di `src/`; grid/flex dipakai di seluruh halaman |

## B. Hasil axe-core

| Halaman | Pelanggaran WCAG 2.1 AA |
|---|---|
| `#/` | 0 |
| `#/cari-lawan` | 0 |
| `#/detail/futsal-tebet-malam` | 0 |
| `#/kontak` | 0 |
| `#/tentang` | 0 |

## C. Kontras terukur

| Pasangan | Rasio |
|---|---|
| `ink-dim` lama `#9dc3bb` / `abyss` | 8,82:1 (sudah lolos AA) |
| `ink-dim` baru `#a9cdc6` / `abyss` | 9,85:1 |
| `ink-dim` baru / `abyss-2` | 9,05:1 |
| `ink` / `abyss` | 15,34:1 |
| `mint` / `abyss` | 10,21:1 |
| `abyss/75` di atas `mint` (eyebrow banner) | 5,51:1 |
| `abyss/80` di atas `mint` (paragraf banner) | 6,35:1 |

Catatan: temuan awal "text-ink-dim gagal kontras" tidak terbukti untuk latar solid
(8,82:1). Nilai tetap dinaikkan agar ada margin saat teks berada di atas foto/gradient.

## D. Aset

- Semua foto Unsplash kini lokal: `public/assets/images/*.webp` (total ± 570 KB).
- `<img>` memakai `width`/`height` intrinsik; `loading="lazy"` + `decoding="async"`
  untuk semua gambar non-hero. Hero memakai `fetchpriority="high"` dan `<link rel="preload">`.
- `public/og-image.png` 1200×630 (173 KB) valid, dirujuk dengan URL absolut di `index.html`.

## E. Catatan `data-v-*`

Tidak ada lagi `data-v-<hash>` karena seluruh blok `<style scoped>` dipindah ke
`src/style.css` (transition menu/FAQ/modal). Satu-satunya atribut tersisa adalah
`data-v-app` pada `#app`, yaitu penanda mount milik runtime Vue — bukan artefak CSS
dan tidak mengubah semantik elemen.
