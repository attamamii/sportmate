# Panduan Deploy SportMate

Dokumen ini menjelaskan cara menjalankan SportMate di komputer, menyambungkannya ke database, dan mempublikasikannya sampai bisa dibuka orang lain lewat internet.

---

## 0. Tiga mode aplikasi

| Mode | Syarat | Perilaku |
|---|---|---|
| **Demo** | tanpa `.env` | 9 sesi contoh tampil, form cuma validasi (data tidak tersimpan) |
| **Semi-live** | isi `VITE_FORMSPREE_*` | form terkirim ke email, daftar sesi masih data contoh |
| **Live** | isi `VITE_SUPABASE_*` | sesi dibaca dari database, pendaftar & pesan kontak tersimpan |

Tanpa konfigurasi apa pun aplikasi **tetap jalan** — penting supaya demo di kelas tidak pernah blank.

---

## 1. Jalan di komputer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil produksi ke folder dist/
npm run preview  # cek hasil build
```

### Kalau muncul error `npm.ps1 cannot be loaded`

Windows memblokir script PowerShell. Pilih salah satu:

```powershell
# A. pakai npm.cmd (tanpa ubah sistem)
npm.cmd install
npm.cmd run dev

# B. izinkan script untuk user sendiri (sekali saja)
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Atau pakai Command Prompt (`cmd`) alih-alih PowerShell.

---

## 2. Siapkan database (Supabase, gratis)

1. Daftar di <https://supabase.com> → **New project** (pilih region Singapore biar dekat).
2. Buka **SQL Editor** → **New query**, tempel isi `supabase/schema.sql` → **Run**.
3. Query baru lagi, tempel isi `supabase/seed.sql` → **Run** (opsional, mengisi 9 sesi contoh).
4. Buka **Project Settings → API**, catat:
   - `Project URL` → `VITE_SUPABASE_URL`
   - `anon public` key → `VITE_SUPABASE_ANON_KEY`

> `anon key` memang aman dipakai di browser **selama RLS aktif** — dan RLS sudah diatur di `schema.sql` (publik hanya bisa membaca sesi & menambah pendaftar, tidak bisa membaca data pendaftar).

5. Di root proyek, salin `.env.example` menjadi `.env`, isi dua nilai di atas, lalu jalankan ulang `npm run dev`.

Cek berhasil: buka halaman **Cari Sesi**, daftar sesi akan sama seperti sebelumnya (memang di-seed), tapi sekarang tersimpan di database. Daftar satu sesi → lihat di **Table Editor → session_participants**, barisnya muncul dan kolom `joined` di tabel `sessions` bertambah.

### Mengubah isi sesi setelah live

Cukup edit lewat **Table Editor** Supabase — aplikasi otomatis memakai data terbaru saat dibuka. Menambah sesi baru = tambah baris di tabel `sessions` (kolom `notes` bertipe array teks, isi seperti `{"Bawa air","Datang awal"}`).

---

## 3. Notifikasi email (Formspree, opsional)

Supabase sudah menyimpan data, Formspree hanya menambah email masuk ke admin.

1. Daftar di <https://formspree.io> → **New form**.
2. Salin ID form (bagian setelah `https://formspree.io/f/`).
3. Isi di `.env`:
   - `VITE_FORMSPREE_CONTACT_ID` → untuk pesan dari halaman Kontak
   - `VITE_FORMSPREE_JOIN_ID` → untuk setiap pendaftaran sesi

Kalau keduanya kosong, aplikasi tetap menyimpan data ke Supabase; hanya email notifikasinya yang tidak dikirim.

---

## 4. Deploy ke Netlify

### Cara A — paling cepat, tanpa Git (cocok buat demo)

1. `npm run build`
2. Buka <https://app.netlify.com/drop>
3. Drag folder **`dist`** ke halaman tersebut
4. Selesai — dapat URL `https://xxxx.netlify.app`
5. **Site configuration → Change site name** untuk mempercantik URL

Kekurangan: setiap kali kode berubah, harus build + drag ulang. Variabel `.env` ikut ter-bake saat build, jadi pastikan `.env` sudah diisi **sebelum** `npm run build`.

### Cara B — otomatis dari GitHub (disarankan)

1. Push repo ke GitHub (lihat bagian 5, langkah 1–3).
2. Netlify → **Add new site → Import an existing project** → pilih repo.
3. Build command: `npm run build`, Publish directory: `dist` (sudah otomatis terbaca dari `netlify.toml`).
4. **Site configuration → Environment variables** → tambahkan semua variabel `VITE_*` dari `.env`.
5. **Deploy site**. Setiap `git push` ke `main` akan otomatis deploy ulang.

---

## 5. Deploy ke GitHub Pages

1. Buat repository kosong di <https://github.com/new> (jangan centang "Add README").
2. Di folder proyek:

   ```bash
   git init -b main
   git add .
   git commit -m "SportMate siap deploy"
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```

3. Buka repo → **Settings → Pages** → **Build and deployment → Source: GitHub Actions**.
4. Tambahkan kredensial di **Settings → Secrets and variables → Actions → New repository secret** (lewati kalau mau mode demo):

   | Name | Value |
   |---|---|
   | `VITE_SUPABASE_URL` | Project URL Supabase |
   | `VITE_SUPABASE_ANON_KEY` | anon key Supabase |
   | `VITE_FORMSPREE_CONTACT_ID` | ID Formspree kontak |
   | `VITE_FORMSPREE_JOIN_ID` | ID Formspree pendaftaran |
   | `VITE_WHATSAPP` | nomor WA admin, mis. `081234567890` |
   | `VITE_CONTACT_EMAIL` | email admin |
   | `VITE_INSTAGRAM` | username IG tanpa `@` |

5. Push ke `main` (atau jalankan workflow manual di tab **Actions**).
6. Situs live di `https://USERNAME.github.io/NAMA-REPO/`.

Workflow `.github/workflows/deploy.yml` sudah disiapkan dan `vite.config.js` memakai `base: './'`, jadi aset tetap ketemu walau di-host di subfolder.

---

## 6. Checklist sebelum dibagikan ke orang

- [ ] `.env` berisi nomor WA, email, dan IG yang **benar** (bukan contoh).
- [ ] Halaman Kontak diuji: pesan muncul di `contact_messages` / email Formspree.
- [ ] Daftar sesi diuji: data masuk ke `session_participants`, kuota bertambah.
- [ ] Coba daftar saat kuota penuh → muncul pesan "Slot sesi ini sudah penuh".
- [ ] Buka di HP (Chrome/Safari) — menu mobile, modal, dan form nyaman dipakai.
- [ ] Cek `og:image` di `index.html`: saat ini sudah menunjuk ke `https://attamamii.github.io/sportmate/og-image.png` (1200×630). Kalau pindah domain, ganti URL absolutnya.
- [ ] Ganti teks "Tugas Besar Desain Web" di footer kalau tidak ingin disebut tugas.
- [ ] Jangan pernah commit `.env` — sudah masuk `.gitignore`.

---

## 7. Troubleshooting

| Gejala | Penyebab & solusi |
|---|---|
| Halaman putih setelah deploy | Buka DevTools → Console. Biasanya aset 404: pastikan build memakai `base: './'` (sudah diset) dan yang di-upload adalah **isi** `dist`, bukan folder proyek. |
| Refresh di halaman detail jadi 404 | Hanya terjadi kalau router diganti ke `createWebHistory`. Selama memakai hash (`#/detail/...`) aman. Kalau tetap mau history mode, redirect `/* → /index.html` di `netlify.toml` sudah tersedia. |
| Form selalu "mode demo" | Variabel `VITE_*` tidak terbaca. Vite hanya membaca env saat **build**, jadi isi `.env` lalu build ulang. Di Netlify/GitHub, isi lewat dashboard environment variables. |
| `new row violates row-level security policy` | `supabase/schema.sql` belum dijalankan ulang setelah tabel dibuat, atau policy insert belum ada. Jalankan ulang file tersebut (idempoten). |
| Error `SESSION_FULL` | Kuota sesi sudah penuh — perilaku normal, pesan sudah ramah di UI. |
| Gagal ambil sesi, fallback ke data contoh | Cek Console: URL/key salah, atau policy `sessions_read_public` belum aktif. Aplikasi sengaja tidak blank. |
| `npm.ps1 cannot be loaded` | Lihat bagian 1 (pakai `npm.cmd`). |

---

## 8. Batasan yang perlu diketahui

- **Belum ada login.** Siapa pun bisa mendaftar dengan nama apa saja. Untuk produksi serius, tambahkan Supabase Auth + verifikasi OTP WhatsApp.
- **Belum ada halaman "buat sesi".** Sesi baru ditambah lewat Table Editor Supabase (atau bikin halaman admin).
- **Spam form.** Insert anonim bisa dibanjiri bot. Tambahkan Cloudflare Turnstile atau rate limit kalau sudah ramai.
- **Gratis ada batasnya.** Supabase free tier: 500 MB database, proyek di-pause kalau 7 hari tidak ada aktivitas. Netlify/GitHub Pages free tier lebih dari cukup untuk trafik tugas besar.
