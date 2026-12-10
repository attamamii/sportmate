<template>
  <section class="relative isolate overflow-hidden border-b border-line">
    <div class="photo-frame absolute inset-0 -z-10">
      <img
        :src="heroPhoto"
        alt="Suasana sesi olahraga bareng SportMate"
        class="h-full w-full object-cover opacity-60"
        fetchpriority="high"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/75 to-abyss/25"></div>
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_0%,rgba(63,224,197,0.20),transparent_55%)]"></div>
    </div>

    <div class="shell flex min-h-[620px] flex-col justify-end pb-14 pt-28 sm:min-h-[720px] sm:pb-20">
      <div class="max-w-4xl">
        <span class="text-xs font-medium text-ink-dim">Jabodetabek</span>

        <h1 class="display mt-6 text-[3.25rem] sm:text-7xl lg:text-[90px]">
          Mager olahraga<br />sendirian?
          <span class="block text-mint">Cari temannya di sini.</span>
        </h1>

        <p class="mt-5 max-w-xl text-base leading-relaxed text-ink-dim sm:text-lg">
          SportMate nemuin kamu orang-orang yang mainnya sama dan jadwalnya nyambung. Futsal, badminton, lari, sampai yoga — tinggal pilih, daftar, datang.
        </p>

        <form
          @submit.prevent="emit('search', keyword)"
          class="mt-8 flex w-full max-w-xl flex-col gap-2 rounded-[28px] border border-line bg-abyss/70 p-2 backdrop-blur sm:flex-row sm:rounded-full"
        >
          <label class="sr-only" for="hero-search">Cari olahraga atau lokasi</label>
          <div class="flex flex-1 items-center gap-3 px-4">
            <i class="fa-solid fa-magnifying-glass text-mint"></i>
            <input
              id="hero-search"
              v-model="keyword"
              type="text"
              placeholder="Coba ketik “futsal tebet” atau “lari pagi”…"
              class="h-12 w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-ink-dim/60"
            />
          </div>
          <button type="submit" class="btn-primary h-12 shrink-0">
            Cari Sekarang <i class="fa-solid fa-arrow-right text-xs"></i>
          </button>
        </form>

        <div class="mt-10 grid max-w-2xl grid-cols-3 gap-4 border-t border-line pt-6">
          <div v-for="s in stats" :key="s.label">
            <p class="text-2xl font-extrabold text-mint sm:text-3xl">{{ s.value }}</p>
            <p class="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-dim sm:text-[11px]">{{ s.label }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { heroPhoto } from '../data/photos'

const emit = defineEmits(['search'])
const keyword = ref('')

const stats = [
  { value: '2.400+', label: 'member aktif' },
  { value: '128', label: 'sesi / minggu' },
  { value: '8', label: 'cabang olahraga' }
]
</script>
