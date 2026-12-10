<template>
  <section class="border-b border-line bg-abyss-2">
    <div class="shell py-14 sm:py-20">
      <div class="flex items-end justify-between gap-4">
        <div>
          <p class="eyebrow">Mau main apa hari ini?</p>
          <h2 class="display mt-2 text-3xl sm:text-5xl">Pilih arena kamu</h2>
        </div>
        <RouterLink
          to="/cari-lawan"
          class="hidden items-center gap-2 text-sm font-bold text-mint transition-all hover:gap-3 sm:inline-flex"
        >
          Lihat semua <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
        </RouterLink>
      </div>

      <div class="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        <button
          v-for="s in sports"
          :key="s.name"
          @click="emit('pick', s.name)"
          class="group flex items-center gap-3 bg-abyss p-5 text-left transition-colors duration-200 hover:bg-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mint"
        >
          <span class="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-abyss-3 text-mint transition-colors group-hover:bg-abyss group-hover:text-mint">
            <i :class="s.icon" aria-hidden="true"></i>
          </span>
          <span class="min-w-0 flex-1">
            <span class="block truncate font-bold transition-colors group-hover:text-abyss">{{ s.name }}</span>
            <span class="block text-xs font-medium text-ink-dim transition-colors group-hover:text-abyss/70">{{ s.count }} sesi aktif</span>
          </span>
          <i class="fa-solid fa-arrow-right text-xs text-ink-dim/50 transition-all group-hover:translate-x-1 group-hover:text-abyss" aria-hidden="true"></i>
        </button>
      </div>

      <RouterLink to="/cari-lawan" class="btn-ghost mt-4 w-full sm:hidden">
        Lihat semua sesi <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
      </RouterLink>
    </div>
  </section>
</template>

<script setup>
import { sports } from '../data/sessions'

const emit = defineEmits(['pick'])
</script>
