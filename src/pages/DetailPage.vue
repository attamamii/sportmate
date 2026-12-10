<template>
  <div class="shell pb-20 pt-10 sm:pt-14">
    <div v-if="session">
      <RouterLink to="/cari-lawan" class="inline-flex items-center gap-2 text-sm font-bold text-mint transition-all hover:gap-3">
        <i class="fa-solid fa-arrow-left text-xs" aria-hidden="true"></i> Balik ke daftar sesi
      </RouterLink>

      <div class="mt-5 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div class="overflow-hidden rounded-lg border border-line bg-abyss-2">
          <!-- Cover photograph -->
          <div class="photo-frame relative aspect-[16/10] overflow-hidden sm:aspect-[16/9]">
            <img
              :src="photo"
              :alt="'Ilustrasi sesi ' + session.sport"
              :width="IMAGE_WIDTH"
              :height="IMAGE_HEIGHT"
              class="h-full w-full object-cover opacity-70"
              fetchpriority="high"
              decoding="async"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-abyss-2 via-abyss-2/35 to-transparent"></div>

            <div class="absolute inset-x-5 top-5 flex flex-wrap items-center gap-2 sm:inset-x-8">
              <span class="inline-flex h-7 items-center gap-1.5 rounded-full bg-mint px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-abyss">
                <i :class="session.icon" aria-hidden="true"></i>{{ session.sport }}
              </span>
              <span class="inline-flex h-7 items-center rounded-full bg-abyss/70 px-3 text-[10px] font-bold text-ink backdrop-blur">
                {{ session.level }}
              </span>
              <span v-if="sisa <= 3" class="inline-flex h-7 items-center gap-1 rounded-full bg-orange-500 px-3 text-[10px] font-bold text-abyss">
                <i class="fa-solid fa-fire" aria-hidden="true"></i>Tinggal {{ sisa }} slot!
              </span>
            </div>

            <div class="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <h1 class="display max-w-2xl text-3xl sm:text-5xl">{{ session.title }}</h1>
              <p class="mt-3 inline-flex items-center gap-2 text-sm font-medium text-ink-dim">
                <i class="fa-solid fa-user-tie text-mint" aria-hidden="true"></i>Dikoordinir {{ session.coach }}
              </p>
            </div>
          </div>

          <div class="p-5 sm:p-8">
            <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div v-for="info in infos" :key="info.label" class="rounded-lg border border-line bg-abyss p-4">
                <p class="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-dim">
                  <i :class="info.icon" class="mr-1 text-mint" aria-hidden="true"></i>{{ info.label }}
                </p>
                <p class="mt-1.5 text-sm font-bold leading-snug text-ink">{{ info.value }}</p>
              </div>
            </div>

            <h2 class="mt-9 text-xl font-extrabold">Ceritanya gimana sih sesinya?</h2>
            <p class="mt-2 text-sm leading-relaxed text-ink-dim sm:text-[15px]">{{ session.desc }}</p>

            <h2 class="mt-8 text-xl font-extrabold">Yang perlu kamu tau</h2>
            <ul class="mt-3 space-y-2.5">
              <li v-for="n in session.notes" :key="n" class="flex gap-3 text-sm text-ink-dim">
                <span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint/10 text-[10px] text-mint">
                  <i class="fa-solid fa-check" aria-hidden="true"></i>
                </span>
                {{ n }}
              </li>
            </ul>

            <div class="mt-10 border-t border-line pt-8">
              <div class="flex items-end justify-between gap-4">
                <h2 class="text-xl font-extrabold">Sesi lain yang mirip</h2>
                <RouterLink to="/cari-lawan" class="text-xs font-bold text-mint hover:underline">Lihat semua</RouterLink>
              </div>
              <div class="mt-4 grid gap-3 sm:grid-cols-2">
                <RouterLink
                  v-for="r in related"
                  :key="r.id"
                  :to="'/detail/' + r.id"
                  class="group flex items-center gap-3 rounded-lg border border-line bg-abyss p-4 transition-all duration-300 hover:border-mint/50"
                >
                  <span class="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-white" :style="{ background: r.tint }">
                    <i :class="r.icon" aria-hidden="true"></i>
                  </span>
                  <span class="min-w-0">
                    <span class="block truncate text-sm font-bold leading-snug transition-colors group-hover:text-mint">{{ r.title }}</span>
                    <span class="mt-0.5 block text-xs text-ink-dim">{{ r.day }}, {{ r.time }}</span>
                  </span>
                  <i class="fa-solid fa-arrow-right ml-auto text-[10px] text-ink-dim transition-transform group-hover:translate-x-1 group-hover:text-mint" aria-hidden="true"></i>
                </RouterLink>
              </div>
            </div>
          </div>
        </div>

        <!-- Booking card -->
        <aside class="h-fit lg:sticky lg:top-28">
          <div class="rounded-lg border border-line bg-abyss-2 p-6 sm:p-8">
            <p class="eyebrow">Kuota minggu ini</p>
            <p class="mt-2 text-5xl font-extrabold tracking-tight text-ink">
              {{ session.joined }}<span class="text-2xl text-ink-dim">/{{ session.quota }}</span>
            </p>
            <div
              class="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"
              role="progressbar"
              :aria-label="'Kuota sesi ' + session.title"
              :aria-valuenow="session.joined"
              aria-valuemin="0"
              :aria-valuemax="session.quota"
            >
              <div class="h-full rounded-full bg-mint transition-all duration-500" :style="{ width: percent + '%' }"></div>
            </div>

            <div class="mt-6 space-y-3 border-t border-line pt-6 text-sm">
              <p class="flex justify-between gap-4"><span class="text-ink-dim">Iuran</span><strong class="text-ink">{{ formatRupiah(session.price) }}</strong></p>
              <p class="flex justify-between gap-4"><span class="text-ink-dim">Jadwal</span><strong class="text-ink">{{ session.day }}</strong></p>
              <p class="flex justify-between gap-4"><span class="text-ink-dim">Jam</span><strong class="text-ink">{{ session.time }}</strong></p>
            </div>

            <button @click="modalOpen = true" class="btn-primary mt-7 w-full">
              <i class="fa-solid fa-ticket text-xs" aria-hidden="true"></i> Ikut Sesi Ini
            </button>
            <button
              @click="shareSession"
              class="btn-ghost mt-2 w-full"
            >
              <i :class="shared ? 'fa-solid fa-check' : 'fa-solid fa-share-nodes'" class="text-xs" aria-hidden="true"></i>
              {{ shared ? 'Link udah disalin!' : 'Ajakin Temen' }}
            </button>
            <p class="mt-4 text-center text-[11px] text-ink-dim">
              <i class="fa-solid fa-lock mr-1 text-mint" aria-hidden="true"></i>Batal H-3 jam aman, nggak ada denda.
            </p>
          </div>
        </aside>
      </div>

      <JoinModal :show="modalOpen" :session="session" @close="modalOpen = false" @joined="bump" />
    </div>

    <div v-else class="rounded-lg border border-line bg-abyss-2 p-12 text-center">
      <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-abyss-3 text-2xl text-mint">
        <i class="fa-solid fa-map-location-dot" aria-hidden="true"></i>
      </span>
      <h1 class="mt-5 text-xl font-extrabold">Waduh, sesinya nggak ketemu</h1>
      <p class="mt-2 text-sm text-ink-dim">Mungkin link-nya salah atau sesinya udah tutup. Balik aja ke daftar, masih banyak yang lain.</p>
      <RouterLink to="/cari-lawan" class="btn-primary mt-6">Lihat sesi lain</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import JoinModal from '../components/JoinModal.vue'
import { formatRupiah } from '../data/sessions'
import { sessions, bumpJoined } from '../data/store'
import { sportPhoto, IMAGE_WIDTH, IMAGE_HEIGHT } from '../data/photos'

const props = defineProps({ id: { type: String, required: true } })
const modalOpen = ref(false)
const shared = ref(false)

const session = computed(() => sessions.find((s) => s.id === props.id))
const photo = computed(() => (session.value ? sportPhoto(session.value.sport, 1400) : ''))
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

async function shareSession() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    shared.value = true
    setTimeout(() => (shared.value = false), 2000)
  } catch {
    window.prompt('Salin link ini:', window.location.href)
  }
}
</script>
