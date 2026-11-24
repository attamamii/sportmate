<template>
  <section class="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
    <div class="relative overflow-hidden rounded-[28px] sm:rounded-[48px] bg-[#14532D] text-white field-lines shadow-lg">
      <div class="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-lime-300/25 blur-3xl" aria-hidden="true"></div>
      <div class="absolute -bottom-28 right-0 w-96 h-96 rounded-full bg-orange-500/25 blur-3xl" aria-hidden="true"></div>
      <div class="absolute inset-0 stripe-bg" aria-hidden="true"></div>
      <!-- garis lapangan -->
      <div class="absolute inset-6 sm:inset-10 border-2 border-white/15 rounded-[20px] sm:rounded-[32px] pointer-events-none" aria-hidden="true"></div>
      <div class="absolute left-1/2 top-6 bottom-6 sm:top-10 sm:bottom-10 w-0.5 bg-white/15 pointer-events-none hidden sm:block" aria-hidden="true"></div>
      <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-40 sm:h-40 border-2 border-white/15 rounded-full pointer-events-none" aria-hidden="true"></div>

      <div class="relative px-6 py-14 sm:px-14 sm:py-20 text-center max-w-3xl mx-auto">
        <span class="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-bold text-lime-200">
          <span class="w-2 h-2 rounded-full bg-lime-300 animate-pulse"></span>
          128 sesi buka minggu ini di Jabodetabek
        </span>
        <h1 class="mt-5 font-extrabold tracking-tight leading-[1.05] text-4xl sm:text-6xl">
          Mager olahraga<br />sendirian?
          <span class="block text-lime-300">Cari temannya di sini.</span>
        </h1>
        <p class="mt-5 text-base sm:text-lg text-white/70 leading-relaxed max-w-xl mx-auto">
          SportMate nemuin kamu orang-orang yang mainnya sama dan jadwalnya nyambung. Futsal, badminton, lari, sampai yoga — tinggal pilih, daftar, datang.
        </p>

        <form @submit.prevent="emit('search', keyword)" class="mt-8 flex flex-col sm:flex-row gap-2 max-w-xl mx-auto bg-white/10 border border-white/15 backdrop-blur-sm rounded-[24px] sm:rounded-full p-2">
          <label class="sr-only" for="hero-search">Cari olahraga atau lokasi</label>
          <div class="flex items-center gap-2 flex-1 px-4">
            <i class="fa-solid fa-magnifying-glass text-lime-300"></i>
            <input
              id="hero-search"
              v-model="keyword"
              type="text"
              placeholder="Coba ketik “futsal tebet” atau “lari pagi”…"
              class="w-full h-12 bg-transparent outline-none text-sm font-medium placeholder:text-white/40 text-white"
            />
          </div>
          <button
            type="submit"
            class="h-12 px-7 rounded-2xl sm:rounded-full bg-lime-300 text-[#152219] text-sm font-extrabold hover:bg-lime-200 hover:shadow-md active:scale-95 transition-all duration-300"
          >
            Cari Sekarang
          </button>
        </form>

        <div class="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
          <div v-for="s in stats" :key="s.label" class="flex items-center gap-2.5">
            <span class="font-extrabold text-xl text-lime-300">{{ s.value }}</span>
            <span class="text-white/60 font-medium text-left leading-tight">{{ s.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search'])
const keyword = ref('')

const stats = [
  { value: '2.400+', label: 'member\naktif' },
  { value: '128', label: 'sesi / minggu' },
  { value: '8', label: 'cabang\nolahraga' }
]
</script>
