# SportMate — Cari Teman Olahraga

Platform buat nemuin orang yang olahraga dan jadwalnya sama. Dibikin sebagai Tugas Besar Desain Web.

**Live:** <https://attamamii.github.io/sportmate/>

## Cara jalanin

```bash
npm install
npm run dev     # buka http://localhost:5173
npm run build   # hasil build masuk ke folder dist/
npm run preview # cek hasil build secara lokal
```

> PowerShell Windows kadang memblokir `npm` (`npm.ps1 cannot be loaded`).
> Pakai `npm.cmd run dev`, atau jalankan sekali:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

## Mau dipakai orang lain? Baca [DEPLOY.md](./DEPLOY.md)

Hasil audit aksesibilitas & kesiapan UAS ada di [AUDIT.md](./AUDIT.md).

Isinya langkah lengkap: setup Supabase, Formspree, deploy Netlify, GitHub Pages, sampai checklist sebelum dibagikan.

Tanpa konfigurasi tambahan aplikasi jalan dalam **mode demo** (data contoh, form tidak mengirim ke mana pun). Isi `.env` (contoh di `.env.example`) untuk mengaktifkan database dan notifikasi email.

| Variabel | Fungsi |
|---|---|
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | baca sesi + simpan pendaftar/pesan |
| `VITE_FORMSPREE_CONTACT_ID`, `VITE_FORMSPREE_JOIN_ID` | notifikasi email (opsional) |
| `VITE_WHATSAPP`, `VITE_CONTACT_EMAIL`, `VITE_INSTAGRAM` | kontak admin di footer & halaman kontak |

Skema database ada di `supabase/schema.sql` (RLS aktif), data contoh di `supabase/seed.sql`.

## Yang dipake

- Vue 3 (Composition API, `<script setup>`)
- Vue Router (5 halaman + 1 dynamic route, hash mode)
- Tailwind CSS v4 — dikompilasi saat build via `@tailwindcss/vite`
- Font Awesome (ikon), Host Grotesk (font)
- Foto olahraga lokal berformat WebP di `public/assets/images/` (dioptimalkan, punya width/height eksplisit)
- Supabase JS (database, optional) + Formspree (notifikasi, optional)
- Vite (build tool)

## Halaman (routes)

| Halaman | Route | Isi |
|---|---|---|
| Beranda | `/` | Hero + search, grid olahraga, sesi rame, cara ikut, testimoni, FAQ, CTA |
| Tentang | `/tentang` | Cerita awal, statistik, nilai, tim, misi |
| Cari Sesi | `/cari-lawan` | Daftar 9 sesi + search, filter olahraga, filter level (`v-for`) |
| Detail Sesi | `/detail/:id` | Detail 1 sesi dari daftar (dynamic route), tombol ikut + modal |
| Kontak | `/kontak` | Info channel + form kirim pesan (nama, email, keperluan, pesan) |

## Komponen (9)

1. `AppHeader.vue` — navbar + menu mobile
2. `AppFooter.vue` — footer
3. `HeroSection.vue` — hero + form search
4. `SportGrid.vue` — grid pilihan olahraga
5. `SessionCard.vue` — kartu sesi (dipake berulang via `v-for`)
6. `HowItWorks.vue` — 3 langkah cara ikut
7. `TestimonialList.vue` — kata member
8. `FaqAccordion.vue` — FAQ buka-tutup
9. `JoinModal.vue` — modal form ikut sesi + validasi

## Fitur interaktif

- Search + filter sesi (keyword, olahraga, level) — halaman Cari Sesi
- Modal ikut sesi dengan validasi (nama, WA, level, persetujuan) + kirim ke database
- Form kontak dengan validasi + status terkirim
- FAQ accordion, menu mobile, transisi antar-halaman
- Data sesi reaktif: langsung terisi data contoh, lalu diganti data Supabase bila tersedia

## Warna

Nuansa lapangan: hijau tua `#14532D`, hijau rumput `#15803D`, lime `#BEF264`,
aksen oranye `#EA580C`. Background krem kehijauan `#F4F6F1`, kartu `#EDF2E7`.
Semua tombol pill (`rounded-full`), kartu membulat besar, responsif mobile–tablet–desktop.
