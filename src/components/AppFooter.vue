<template>
  <footer class="mt-20">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="bg-[#14532D] text-white rounded-[32px] sm:rounded-[48px] p-8 sm:p-12 relative overflow-hidden shadow-lg">
        <div class="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-lime-300/20 blur-3xl" aria-hidden="true"></div>
        <div class="absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-orange-500/20 blur-3xl" aria-hidden="true"></div>
        <div class="absolute inset-0 stripe-bg opacity-60" aria-hidden="true"></div>

        <div class="relative grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div class="flex items-center gap-2.5">
              <span class="w-10 h-10 rounded-2xl bg-lime-300 text-[#14532D] grid place-items-center text-lg">
                <i class="fa-solid fa-volleyball"></i>
              </span>
              <span class="font-extrabold text-xl tracking-tight">SportMate</span>
            </div>
            <p class="mt-4 text-sm leading-relaxed text-white/70 max-w-sm">
              Buat kamu yang pengin olahraga rutin tapi males sendirian. Cari sesi yang cocok, daftar, terus tinggal datang bawa semangat.
            </p>
            <div class="mt-5 flex gap-2">
              <a v-for="s in socials" :key="s.icon" :href="s.href" target="_blank" rel="noopener" :aria-label="s.label"
                class="w-10 h-10 grid place-items-center rounded-full bg-white/10 border border-white/10 text-white/80 hover:bg-lime-300 hover:text-[#14532D] hover:scale-105 active:scale-95 transition-all duration-300">
                <i :class="s.icon"></i>
              </a>
            </div>
          </div>
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-lime-200/80">Jelajah</p>
            <ul class="mt-4 space-y-2.5 text-sm font-medium">
              <li v-for="l in nav" :key="l.to">
                <RouterLink :to="l.to" class="text-white/75 hover:text-lime-200 hover:translate-x-1 inline-block transition-all duration-200">{{ l.label }}</RouterLink>
              </li>
            </ul>
          </div>
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-lime-200/80">Sesi rame minggu ini</p>
            <ul class="mt-4 space-y-2.5 text-sm font-medium text-white/75">
              <li class="flex items-center gap-2"><i class="fa-solid fa-person-running text-lime-300"></i> Lari pagi GBK — Senin</li>
              <li class="flex items-center gap-2"><i class="fa-solid fa-futbol text-lime-300"></i> Futsal Tebet — Rabu</li>
              <li class="flex items-center gap-2"><i class="fa-solid fa-table-tennis-paddle-ball text-lime-300"></i> Badminton Depok — Sabtu</li>
            </ul>
          </div>
        </div>

        <div class="relative mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-2 items-center justify-between text-xs text-white/55">
          <p>© 2026 SportMate — Tugas Besar Desain Web. Dibuat dengan keringat (sedikit).</p>
          <p><i class="fa-solid fa-location-dot mr-1"></i>Jakarta, Indonesia</p>
        </div>
      </div>
      <div class="h-8"></div>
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
