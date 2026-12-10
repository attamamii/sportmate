<template>
  <div>
    <HeroSection @search="goSearch" />

    <SportGrid @pick="goPick" />

    <!-- Edgeless photo gallery -->
    <section class="border-b border-line">
      <div class="shell py-16 sm:py-24">
        <div class="flex items-end justify-between gap-4">
          <div>
            <p class="eyebrow">Arena pilihan</p>
            <h2 class="display mt-3 max-w-2xl text-3xl sm:text-5xl">Delapan cabang. Satu lingkaran baru.</h2>
          </div>
          <RouterLink to="/cari-lawan" class="hidden items-center gap-2 text-sm font-bold text-mint transition-all hover:gap-3 sm:inline-flex">
            Jelajahi semua <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
          </RouterLink>
        </div>

        <div class="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <RouterLink
            v-for="(g, i) in gallery"
            :key="g"
            :to="{ path: '/cari-lawan', query: { sport: g } }"
            class="photo-frame group relative aspect-[3/4] overflow-hidden rounded-lg border border-line"
          >
            <img
              :src="sportPhoto(g, 700)"
              :alt="'Sesi ' + g"
              :width="IMAGE_WIDTH"
              :height="IMAGE_HEIGHT"
              class="h-full w-full object-cover opacity-70 transition-all duration-500 group-hover:scale-105 group-hover:opacity-95"
              loading="lazy"
              decoding="async"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/25 to-transparent"></div>
            <div class="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-mint">0{{ i + 1 }}</p>
              <p class="mt-1 text-lg font-extrabold sm:text-xl">{{ g }}</p>
              <span class="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-dim transition-colors group-hover:text-mint">
                Cari sesi <i class="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i>
              </span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Featured sessions -->
    <section class="border-b border-line">
      <div class="shell py-16 sm:py-24">
        <div class="flex items-end justify-between gap-4">
          <div>
            <p class="eyebrow">Lagi rame minggu ini</p>
            <h2 class="display mt-3 text-3xl sm:text-5xl">Sesi yang slotnya cepet habis</h2>
          </div>
          <RouterLink to="/cari-lawan" class="hidden items-center gap-2 text-sm font-bold text-mint transition-all hover:gap-3 sm:inline-flex">
            Lihat semua <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
          </RouterLink>
        </div>

        <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <SessionCard v-for="s in featured" :key="s.id" :session="s" />
        </div>

        <RouterLink to="/cari-lawan" class="btn-ghost mt-6 w-full sm:hidden">
          Lihat semua sesi <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
        </RouterLink>
      </div>
    </section>

    <HowItWorks />
    <TestimonialList />
    <FaqAccordion />

    <!-- Accent closing banner -->
    <section class="bg-mint text-abyss">
      <div class="shell py-16 text-center sm:py-24">
        <p class="text-[11px] font-bold uppercase tracking-[0.22em] text-abyss/75">Jangan cuma di-add ke wishlist</p>
        <h2 class="display mx-auto mt-4 max-w-3xl text-4xl sm:text-6xl lg:text-7xl">
          Besok sore mau ngapain?<br />Mending keringatan bareng.
        </h2>
        <p class="mx-auto mt-5 max-w-md text-sm font-medium leading-relaxed text-abyss/80">
          Pilih sesinya sekarang, besok tinggal datang. Kalau nggak cocok ya tinggal coba sesi lain — gampang kan.
        </p>
        <div class="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
          <RouterLink to="/cari-lawan" class="btn-dark">
            Cari Sesi Main <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
          </RouterLink>
          <RouterLink
            to="/tentang"
            class="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-abyss/25 px-6 text-sm font-bold text-abyss transition-all hover:bg-abyss/5 active:scale-95"
          >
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
import { sportPhoto, gallerySports, IMAGE_WIDTH, IMAGE_HEIGHT } from '../data/photos'

const router = useRouter()
const gallery = gallerySports
const featured = computed(() => [...sessions].sort((a, b) => (b.joined / b.quota) - (a.joined / a.quota)).slice(0, 6))

function goSearch(keyword) {
  router.push({ path: '/cari-lawan', query: keyword ? { q: keyword } : {} })
}
function goPick(sport) {
  router.push({ path: '/cari-lawan', query: { sport } })
}
</script>
