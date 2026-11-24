<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
    <p class="text-xs font-bold uppercase tracking-widest text-[#15803D]">Daftar sesi main</p>
    <h1 class="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight">Mau ikut yang mana?</h1>
    <p class="mt-2 text-sm text-[#152219]/60 max-w-xl">Ada {{ filtered.length }} sesi buka minggu ini. Ketik buat nyari, atau pencet salah satu olahraganya.</p>
    <p v-if="sessionsStatus === 'error'" class="mt-3 text-xs font-semibold text-orange-800 bg-orange-100 rounded-2xl px-4 py-3 max-w-xl">
      <i class="fa-solid fa-triangle-exclamation mr-1"></i>Gagal memuat data live, sementara menampilkan data contoh. Cek koneksi atau kredensial Supabase.
    </p>

    <div class="mt-6 flex flex-col sm:flex-row gap-2">
      <div class="flex items-center gap-2 flex-1 bg-[#EDF2E7] rounded-full px-5 shadow-sm focus-within:ring-2 focus-within:ring-[#15803D]/40 transition-shadow">
        <i class="fa-solid fa-magnifying-glass text-[#15803D]"></i>
        <label class="sr-only" for="explore-q">Cari sesi</label>
        <input
          id="explore-q"
          v-model="q"
          type="text"
          placeholder="Cari olahraga, tempat, atau hari… misal “sabtu”"
          class="w-full h-12 bg-transparent outline-none text-sm font-medium placeholder:text-[#152219]/40"
        />
        <button v-if="q" @click="q = ''" aria-label="Hapus pencarian" class="w-8 h-8 grid place-items-center rounded-full hover:bg-[#14532D]/10 active:scale-95 transition-all">
          <i class="fa-solid fa-xmark text-[#152219]/50"></i>
        </button>
      </div>
      <div class="flex items-center gap-2 bg-[#EDF2E7] rounded-full px-5 shadow-sm">
        <i class="fa-solid fa-layer-group text-[#15803D]"></i>
        <label class="sr-only" for="explore-level">Filter level</label>
        <select id="explore-level" v-model="level" class="h-12 bg-transparent outline-none text-sm font-bold cursor-pointer">
          <option value="">Semua level</option>
          <option>Pemula</option>
          <option>Santai</option>
          <option>Menengah</option>
          <option>Semua level</option>
        </select>
      </div>
    </div>

    <div class="mt-4 flex flex-wrap gap-2">
      <button
        @click="sport = ''"
        class="h-10 px-5 rounded-full text-[13px] font-bold active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
        :class="!sport ? 'bg-[#14532D] text-white shadow-sm' : 'bg-[#EDF2E7] text-[#152219]/70 hover:bg-[#14532D]/10'"
      >
        Semua
      </button>
      <button
        v-for="s in sports"
        :key="s.name"
        @click="sport = sport === s.name ? '' : s.name"
        class="h-10 px-4 rounded-full text-[13px] font-bold active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
        :class="sport === s.name ? 'bg-[#14532D] text-white shadow-sm' : 'bg-[#EDF2E7] text-[#152219]/70 hover:bg-[#14532D]/10'"
      >
        <i :class="s.icon" class="mr-1.5"></i>{{ s.name }}
      </button>
    </div>

    <div v-if="filtered.length" class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <SessionCard v-for="s in filtered" :key="s.id" :session="s" />
    </div>
    <div v-else class="mt-6 bg-[#EDF2E7] rounded-[28px] p-12 text-center shadow-sm">
      <span class="mx-auto w-16 h-16 rounded-full bg-[#14532D]/10 grid place-items-center text-2xl text-[#14532D]">
        <i class="fa-solid fa-face-frown"></i>
      </span>
      <h2 class="mt-4 font-extrabold text-lg">Yah, nggak ketemu…</h2>
      <p class="mt-1 text-sm text-[#152219]/60 max-w-sm mx-auto">
        Coba ganti kata kuncinya, atau hapus filternya. Kalau emang belum ada, usul aja lewat halaman kontak — siapa tau dibikinin.
      </p>
      <button @click="reset" class="mt-5 h-11 px-7 rounded-full bg-[#14532D] text-white text-sm font-bold hover:bg-[#15803D] active:scale-95 transition-all">
        Tampilkan semuanya
      </button>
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
