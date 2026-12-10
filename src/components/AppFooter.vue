<template>
  <footer class="border-t border-line bg-abyss-2">
    <div class="shell py-16 sm:py-20">
      <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <RouterLink to="/" class="flex items-center gap-2.5">
            <span class="grid h-10 w-10 place-items-center rounded-lg bg-mint text-lg text-abyss">
              <i class="fa-solid fa-volleyball" aria-hidden="true"></i>
            </span>
            <span class="text-xl font-extrabold tracking-tight">SportMate</span>
          </RouterLink>
          <p class="mt-5 max-w-sm text-sm leading-relaxed text-ink-dim">
            Buat kamu yang pengin olahraga rutin tapi males sendirian. Cari sesi yang cocok, daftar, terus tinggal datang bawa semangat.
          </p>
          <div class="mt-6 flex gap-2">
            <a
              v-for="s in socials"
              :key="s.icon"
              :href="s.href"
              target="_blank"
              rel="noopener"
              :aria-label="s.label"
              class="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-dim transition-all duration-300 hover:border-mint hover:text-mint active:scale-95"
            >
              <i :class="s.icon" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div>
          <p class="eyebrow">Jelajah</p>
          <ul class="mt-5 space-y-3 text-sm font-medium">
            <li v-for="l in nav" :key="l.to">
              <RouterLink
                :to="l.to"
                class="inline-flex items-center gap-2 text-ink-dim transition-all duration-200 hover:gap-3 hover:text-mint"
              >
                <i class="fa-solid fa-arrow-right text-[10px] text-mint/60" aria-hidden="true"></i>{{ l.label }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <div>
          <p class="eyebrow">Sesi rame minggu ini</p>
          <ul class="mt-5 space-y-3 text-sm font-medium text-ink-dim">
            <li class="flex items-center gap-2.5"><i class="fa-solid fa-person-running text-mint" aria-hidden="true"></i> Lari pagi GBK — Senin</li>
            <li class="flex items-center gap-2.5"><i class="fa-solid fa-futbol text-mint" aria-hidden="true"></i> Futsal Tebet — Rabu</li>
            <li class="flex items-center gap-2.5"><i class="fa-solid fa-table-tennis-paddle-ball text-mint" aria-hidden="true"></i> Badminton Depok — Sabtu</li>
          </ul>
          <RouterLink to="/cari-lawan" class="btn-ghost mt-6 h-10 px-5 text-xs">
            Lihat semua sesi <i class="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i>
          </RouterLink>
        </div>
      </div>

      <div class="mt-14 flex flex-col items-center justify-between gap-2 border-t border-line pt-6 text-xs text-ink-dim sm:flex-row">
        <p>© 2026 SportMate</p>
        <p class="inline-flex items-center gap-1.5"><i class="fa-solid fa-location-dot text-mint" aria-hidden="true"></i> Jakarta, Indonesia</p>
      </div>
    </div>

    <div class="overflow-hidden border-t border-line">
      <div class="shell py-5">
        <svg
          class="block w-full select-none text-mint/10"
          viewBox="0 0 1100 150"
          role="presentation"
          aria-hidden="true"
          focusable="false"
        >
          <text
            x="0"
            y="128"
            textLength="1100"
            lengthAdjust="spacingAndGlyphs"
            font-size="150"
            font-weight="800"
            fill="currentColor"
            class="display"
          >SportMate</text>
        </svg>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { config } from '../lib/config'

const waNumber = config.whatsapp.replace(/\D/g, '').replace(/^0/, '62')
const igHandle = config.instagram.replace(/^@/, '')

// Link sosial diambil dari .env supaya tidak ada tautan mati saat dipakai publik.
const socials = [
  { icon: 'fa-brands fa-instagram', label: 'Instagram SportMate', href: `https://instagram.com/${igHandle}` },
  { icon: 'fa-brands fa-whatsapp', label: 'WhatsApp SportMate', href: `https://wa.me/${waNumber}` },
  { icon: 'fa-solid fa-envelope', label: 'Email SportMate', href: `mailto:${config.email}` }
]
const nav = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang', label: 'Tentang kami' },
  { to: '/cari-lawan', label: 'Cari sesi main' },
  { to: '/kontak', label: 'Kontak' }
]
</script>
