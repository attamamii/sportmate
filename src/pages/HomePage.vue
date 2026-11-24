<template>
  <div>
    <HeroSection @search="goSearch" />

    <SportGrid @pick="goPick" />

    <section class="max-w-6xl mx-auto px-4 sm:px-6 mt-14 sm:mt-20">
      <div class="flex items-end justify-between gap-4 mb-5">
        <div>
          <p class="text-xs font-bold uppercase tracking-widest text-[#15803D]">Lagi rame minggu ini</p>
          <h2 class="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight">Sesi yang slotnya cepet habis</h2>
        </div>
        <RouterLink to="/cari-lawan" class="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-[#14532D] hover:gap-3 transition-all">
          Lihat semua <i class="fa-solid fa-arrow-right"></i>
        </RouterLink>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SessionCard v-for="s in featured" :key="s.id" :session="s" />
      </div>
      <RouterLink to="/cari-lawan"
        class="sm:hidden mt-4 flex items-center justify-center gap-2 h-12 rounded-full bg-[#14532D] text-white text-sm font-bold active:scale-95 transition-transform">
        Lihat semua sesi <i class="fa-solid fa-arrow-right"></i>
      </RouterLink>
    </section>

    <HowItWorks />
    <TestimonialList />
    <FaqAccordion />

    <section class="max-w-6xl mx-auto px-4 sm:px-6 mt-14 sm:mt-20">
      <div class="relative overflow-hidden rounded-[28px] sm:rounded-[40px] bg-lime-300 p-8 sm:p-14 text-center shadow-lg">
        <div class="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white/40 blur-3xl" aria-hidden="true"></div>
        <div class="absolute -bottom-20 -right-10 w-72 h-72 rounded-full bg-[#14532D]/15 blur-3xl" aria-hidden="true"></div>
        <i class="fa-solid fa-volleyball text-5xl text-[#14532D]" aria-hidden="true"></i>
        <h2 class="relative mt-4 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#152219]">
          Besok sore mau ngapain?<br />Mending keringatan bareng.
        </h2>
        <p class="relative mt-3 text-sm sm:text-base font-medium text-[#152219]/65 max-w-md mx-auto">
          Pilih sesinya sekarang, besok tinggal datang. Kalau nggak cocok ya tinggal coba sesi lain — gampang kan.
        </p>
        <div class="relative mt-6 flex flex-col sm:flex-row justify-center gap-2">
          <RouterLink to="/cari-lawan"
            class="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-[#14532D] text-white text-sm font-extrabold hover:shadow-lg hover:bg-[#0C3B21] active:scale-95 transition-all duration-300">
            <i class="fa-solid fa-magnifying-glass"></i> Cari Sesi Main
          </RouterLink>
          <RouterLink to="/tentang"
            class="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full border-2 border-[#14532D]/25 text-[#14532D] text-sm font-extrabold hover:bg-[#14532D]/5 active:scale-95 transition-all duration-300">
            Kenalan dulu
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import HeroSection from '../components/HeroSection.vue'
import SportGrid from '../components/SportGrid.vue'
import SessionCard from '../components/SessionCard.vue'
import HowItWorks from '../components/HowItWorks.vue'
import TestimonialList from '../components/TestimonialList.vue'
import FaqAccordion from '../components/FaqAccordion.vue'
import { sessions } from '../data/store'

const router = useRouter()
const featured = computed(() => [...sessions].sort((a, b) => (b.joined / b.quota) - (a.joined / a.quota)).slice(0, 6))

function goSearch(keyword) {
  router.push({ path: '/cari-lawan', query: keyword ? { q: keyword } : {} })
}
function goPick(sport) {
  router.push({ path: '/cari-lawan', query: { sport } })
}
</script>
