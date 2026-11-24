<template>
  <section class="max-w-6xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16">
    <div class="flex items-end justify-between gap-4 mb-5">
      <div>
        <p class="text-xs font-bold uppercase tracking-widest text-[#15803D]">Mau main apa hari ini?</p>
        <h2 class="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight">Pilih arena kamu</h2>
      </div>
      <RouterLink to="/cari-lawan" class="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-[#14532D] hover:gap-3 transition-all">
        Lihat semua <i class="fa-solid fa-arrow-right"></i>
      </RouterLink>
    </div>
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
      <button
        v-for="s in sports"
        :key="s.name"
        @click="emit('pick', s.name)"
        class="group text-left bg-[#EDF2E7] rounded-3xl p-4 sm:p-5 shadow-sm hover:shadow-md hover:scale-[1.03] hover:bg-[#14532D] active:scale-95 transition-all duration-300 ease-sport focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
      >
        <span class="w-11 h-11 rounded-2xl grid place-items-center bg-[#14532D] text-lime-300 group-hover:bg-lime-300 group-hover:text-[#14532D] transition-colors duration-300">
          <i :class="s.icon" class="text-lg"></i>
        </span>
        <span class="block mt-3 font-bold group-hover:text-white transition-colors">{{ s.name }}</span>
        <span class="block text-xs font-medium text-[#152219]/50 group-hover:text-white/60 transition-colors">{{ s.count }} sesi aktif</span>
      </button>
    </div>
  </section>
</template>

<script setup>
import { sports } from '../data/sessions'

const emit = defineEmits(['pick'])
</script>
