<template>
  <div class="shell pb-20 pt-12 sm:pt-16">
    <div class="flex flex-col gap-4 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="eyebrow">Daftar sesi main</p>
        <h1 class="display mt-3 text-4xl sm:text-6xl">Mau ikut yang mana?</h1>
        <p class="mt-3 max-w-xl text-sm text-ink-dim">
          Ada {{ filtered.length }} sesi buka minggu ini. Ketik buat nyari, atau pencet salah satu olahraganya.
        </p>
      </div>
      <RouterLink to="/kontak" class="btn-ghost h-10 shrink-0 px-5 text-xs">
        Usul sesi baru <i class="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i>
      </RouterLink>
    </div>

    <p
      v-if="sessionsStatus === 'error'"
      class="mt-5 max-w-xl rounded-lg border border-orange-400/30 bg-orange-400/10 px-4 py-3 text-xs font-semibold text-orange-200"
    >
      <i class="fa-solid fa-triangle-exclamation mr-1" aria-hidden="true"></i>Gagal memuat data live, sementara menampilkan data contoh. Cek koneksi atau kredensial Supabase.
    </p>

    <div class="mt-8 grid gap-3 sm:grid-cols-[1fr_auto]">
      <div class="flex items-center gap-3 rounded-full border border-line bg-abyss-2 px-5 transition-colors focus-within:border-mint focus-within:ring-2 focus-within:ring-mint/20">
        <i class="fa-solid fa-magnifying-glass text-mint" aria-hidden="true"></i>
        <label class="sr-only" for="explore-q">Cari sesi</label>
        <input
          id="explore-q"
          v-model="q"
          type="text"
          placeholder="Cari olahraga, tempat, atau hari… misal “sabtu”"
          class="h-14 w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-ink-dim/60"
        />
        <button
          v-if="q"
          @click="q = ''"
          aria-label="Hapus pencarian"
          class="grid h-8 w-8 place-items-center rounded-full text-ink-dim transition-colors hover:bg-abyss-3 hover:text-mint active:scale-95"
        >
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>

      <div class="flex items-center gap-3 rounded-full border border-line bg-abyss-2 px-5">
        <i class="fa-solid fa-layer-group text-mint" aria-hidden="true"></i>
        <label class="sr-only" for="explore-level">Filter level</label>
        <select
          id="explore-level"
          v-model="level"
          class="h-14 cursor-pointer bg-transparent pr-2 text-sm font-bold text-ink outline-none [&>option]:bg-abyss-2"
        >
          <option value="">Semua level</option>
          <option>Pemula</option>
          <option>Santai</option>
          <option>Menengah</option>
          <option>Semua level</option>
        </select>
      </div>
    </div>

    <div class="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter cabang olahraga">
      <button
        @click="sport = ''"
        :aria-pressed="!sport"
        class="h-10 rounded-full px-5 text-[13px] font-bold transition-all duration-300 active:scale-95"
        :class="!sport ? 'bg-mint text-abyss' : 'border border-line text-ink-dim hover:border-mint hover:text-mint'"
      >
        Semua
      </button>
      <button
        v-for="s in sports"
        :key="s.name"
        @click="sport = sport === s.name ? '' : s.name"
        :aria-pressed="sport === s.name"
        class="inline-flex h-10 items-center rounded-full px-4 text-[13px] font-bold transition-all duration-300 active:scale-95"
        :class="sport === s.name ? 'bg-mint text-abyss' : 'border border-line text-ink-dim hover:border-mint hover:text-mint'"
      >
        <i :class="s.icon" class="mr-1.5 text-[11px]" aria-hidden="true"></i>{{ s.name }}
      </button>
    </div>

    <h2 class="sr-only">Hasil pencarian sesi</h2>
    <div v-if="filtered.length" class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <SessionCard v-for="s in filtered" :key="s.id" :session="s" :show-badges="false" />
    </div>
    <div v-else class="mt-8 rounded-lg border border-line bg-abyss-2 p-12 text-center">
      <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-abyss-3 text-2xl text-mint">
        <i class="fa-solid fa-face-frown" aria-hidden="true"></i>
      </span>
      <h2 class="mt-5 text-lg font-extrabold">Yah, nggak ketemu…</h2>
      <p class="mx-auto mt-2 max-w-sm text-sm text-ink-dim">
        Coba ganti kata kuncinya, atau hapus filternya. Kalau emang belum ada, usul aja lewat halaman kontak — siapa tau dibikinin.
      </p>
      <button @click="reset" class="btn-primary mt-6">Tampilkan semuanya</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import SessionCard from '../components/SessionCard.vue'
import { sports } from '../data/sessions'
import { sessions, sessionsStatus } from '../data/store'

const route = useRoute()
const q = ref('')
const sport = ref('')
const level = ref('')

onMounted(() => {
  if (route.query.q) q.value = route.query.q
  if (route.query.sport) sport.value = route.query.sport
})

const filtered = computed(() => {
  const key = q.value.toLowerCase().trim()
  return sessions.filter((s) => {
    const matchQ = !key || [s.title, s.sport, s.location, s.day, s.coach].join(' ').toLowerCase().includes(key)
    const matchS = !sport.value || s.sport === sport.value
    const matchL = !level.value || s.level === level.value
    return matchQ && matchS && matchL
  })
})

function reset() {
  q.value = ''; sport.value = ''; level.value = ''
}
</script>
