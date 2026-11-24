<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
    <div v-if="session">
      <RouterLink to="/cari-lawan" class="inline-flex items-center gap-2 text-sm font-bold text-[#14532D] hover:gap-3 transition-all">
        <i class="fa-solid fa-arrow-left"></i> Balik ke daftar sesi
      </RouterLink>

      <div class="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div class="bg-[#EDF2E7] rounded-[28px] p-6 sm:p-10 shadow-sm relative overflow-hidden">
          <div class="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-30" :style="{ background: session.tint }" aria-hidden="true"></div>
          <div class="relative flex flex-wrap items-center gap-2">
            <span class="text-[11px] font-bold uppercase tracking-widest px-3 h-7 inline-flex items-center rounded-full text-white" :style="{ background: session.tint }">
              <i :class="session.icon" class="mr-1.5"></i>{{ session.sport }}
            </span>
            <span class="text-[11px] font-bold px-3 h-7 inline-flex items-center rounded-full bg-[#14532D]/10 text-[#14532D]">{{ session.level }}</span>
            <span class="text-[11px] font-bold px-3 h-7 inline-flex items-center rounded-full bg-orange-100 text-orange-700" v-if="sisa <= 3">
              <i class="fa-solid fa-fire mr-1"></i>Tinggal {{ sisa }} slot!
            </span>
          </div>
          <h1 class="relative mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">{{ session.title }}</h1>
          <p class="relative mt-2 text-sm font-medium text-[#152219]/60"><i class="fa-solid fa-user-tie mr-1.5 text-[#15803D]"></i>Dikoordinir {{ session.coach }}</p>

          <div class="relative mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div v-for="info in infos" :key="info.label" class="bg-[#F4F6F1] rounded-2xl p-3.5 shadow-sm">
              <p class="text-[11px] font-bold uppercase tracking-wider text-[#152219]/45"><i :class="info.icon" class="mr-1"></i>{{ info.label }}</p>
              <p class="mt-1 text-sm font-bold leading-snug">{{ info.value }}</p>
            </div>
          </div>

          <h2 class="relative mt-8 font-extrabold text-lg">Ceritanya gimana sih sesinya?</h2>
          <p class="relative mt-2 text-sm sm:text-[15px] leading-relaxed text-[#152219]/70">{{ session.desc }}</p>

          <h2 class="relative mt-6 font-extrabold text-lg">Yang perlu kamu tau</h2>
          <ul class="relative mt-2 space-y-2">
            <li v-for="n in session.notes" :key="n" class="flex gap-2.5 text-sm text-[#152219]/70">
              <span class="mt-0.5 w-6 h-6 shrink-0 grid place-items-center rounded-full bg-[#15803D]/15 text-[#15803D] text-xs"><i class="fa-solid fa-check"></i></span>
              {{ n }}
            </li>
          </ul>

          <div class="relative mt-8">
            <h2 class="font-extrabold text-lg">Sesi lain yang mirip</h2>
            <div class="mt-3 grid gap-3 sm:grid-cols-2">
              <RouterLink
                v-for="r in related"
                :key="r.id"
                :to="'/detail/' + r.id"
                class="group flex items-center gap-3 bg-[#F4F6F1] rounded-2xl p-4 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-300"
              >
                <span class="w-11 h-11 shrink-0 rounded-2xl grid place-items-center text-white" :style="{ background: r.tint }">
                  <i :class="r.icon"></i>
                </span>
                <span>
                  <span class="block font-bold text-sm leading-snug group-hover:text-[#15803D] transition-colors">{{ r.title }}</span>
                  <span class="block text-xs text-[#152219]/50 mt-0.5">{{ r.day }}, {{ r.time }}</span>
                </span>
              </RouterLink>
            </div>
          </div>
        </div>

        <aside class="lg:sticky lg:top-28 h-fit">
          <div class="bg-[#14532D] text-white rounded-[28px] p-6 sm:p-8 shadow-lg relative overflow-hidden">
            <div class="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-lime-300/20 blur-3xl" aria-hidden="true"></div>
            <p class="relative text-xs font-bold uppercase tracking-widest text-lime-200">Kuota minggu ini</p>
            <p class="relative mt-1 font-extrabold text-4xl">{{ session.joined }}<span class="text-white/40 text-2xl">/{{ session.quota }}</span></p>
            <div class="relative mt-3 h-2.5 rounded-full bg-white/15 overflow-hidden">
              <div class="h-full rounded-full bg-lime-300 transition-all duration-500" :style="{ width: percent + '%' }"></div>
            </div>
            <div class="relative mt-5 space-y-2 text-sm">
              <p class="flex justify-between"><span class="text-white/60">Iuran</span><strong>{{ formatRupiah(session.price) }}</strong></p>
              <p class="flex justify-between"><span class="text-white/60">Jadwal</span><strong>{{ session.day }}</strong></p>
              <p class="flex justify-between"><span class="text-white/60">Jam</span><strong>{{ session.time }}</strong></p>
            </div>
            <button
              @click="modalOpen = true"
              class="relative mt-6 w-full h-12 rounded-full bg-lime-300 text-[#152219] text-sm font-extrabold hover:bg-lime-200 hover:shadow-lg active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#14532D]"
            >
              <i class="fa-solid fa-ticket mr-2"></i>Ikut Sesi Ini
            </button>
            <button
              @click="shared = true; setTimeout(() => shared = false, 2000)"
              class="relative mt-2 w-full h-12 rounded-full border border-white/20 text-sm font-bold text-white/85 hover:bg-white/10 active:scale-95 transition-all"
            >
              <i :class="shared ? 'fa-solid fa-check' : 'fa-solid fa-share-nodes'" class="mr-2"></i>{{ shared ? 'Link udah disalin!' : 'Ajakin Temen' }}
            </button>
            <p class="relative mt-4 text-[11px] text-white/50 text-center"><i class="fa-solid fa-lock mr-1"></i>Batal H-3 jam aman, nggak ada denda.</p>
          </div>
        </aside>
      </div>

      <JoinModal :show="modalOpen" :session="session" @close="modalOpen = false" @joined="bump" />
    </div>

    <div v-else class="bg-[#EDF2E7] rounded-[28px] p-12 text-center shadow-sm">
      <span class="mx-auto w-16 h-16 rounded-full bg-[#14532D]/10 grid place-items-center text-2xl text-[#14532D]">
        <i class="fa-solid fa-map-location-dot"></i>
      </span>
      <h1 class="mt-4 font-extrabold text-xl">Waduh, sesinya nggak ketemu</h1>
      <p class="mt-1 text-sm text-[#152219]/60">Mungkin link-nya salah atau sesinya udah tutup. Balik aja ke daftar, masih banyak yang lain.</p>
      <RouterLink to="/cari-lawan" class="mt-5 inline-flex h-11 px-7 items-center rounded-full bg-[#14532D] text-white text-sm font-bold hover:bg-[#15803D] active:scale-95 transition-all">
        Lihat sesi lain
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import JoinModal from '../components/JoinModal.vue'
import { formatRupiah } from '../data/sessions'
import { sessions, bumpJoined } from '../data/store'

const props = defineProps({ id: { type: String, required: true } })
const modalOpen = ref(false)
const shared = ref(false)

const session = computed(() => sessions.find((s) => s.id === props.id))
const joined = computed(() => (session.value ? session.value.joined : 0))
const sisa = computed(() => (session.value ? Math.max(session.value.quota - joined.value, 0) : 0))
const percent = computed(() => (session.value ? Math.round((joined.value / session.value.quota) * 100) : 0))

const infos = computed(() => session.value ? [
  { label: 'Hari', value: session.value.day, icon: 'fa-solid fa-calendar-day' },
  { label: 'Jam', value: session.value.time, icon: 'fa-solid fa-clock' },
  { label: 'Tempat', value: session.value.location.split(',')[0], icon: 'fa-solid fa-location-dot' },
  { label: 'Iuran', value: formatRupiah(session.value.price), icon: 'fa-solid fa-wallet' }
] : [])

const related = computed(() => {
  if (!session.value) return []
  const others = sessions.filter((s) => s.id !== session.value.id)
  const same = others.filter((s) => s.sport === session.value.sport)
  return [...same, ...others.filter((s) => s.sport !== session.value.sport)].slice(0, 2)
})

function bump() {
  bumpJoined(props.id)
}
</script>
