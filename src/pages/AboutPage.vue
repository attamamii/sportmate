<template>
  <div>
    <!-- Cover hero -->
    <section class="relative isolate overflow-hidden border-b border-line">
      <div class="photo-frame absolute inset-0 -z-10">
        <img
          :src="heroPhoto"
          :width="HERO_WIDTH"
          :height="HERO_HEIGHT"
          alt="Tim SportMate main bareng"
          class="h-full w-full object-cover opacity-50"
          fetchpriority="high"
          decoding="async"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/75 to-abyss/30"></div>
      </div>
      <div class="shell flex min-h-[520px] flex-col justify-end pb-14 pt-24 sm:min-h-[560px] sm:pb-20">
        <p class="eyebrow">Tentang SportMate</p>
        <h1 class="display mt-3 max-w-4xl text-4xl sm:text-6xl lg:text-7xl">
          Berawal dari grup futsal yang <span class="text-mint">selalu kurang orang.</span>
        </h1>
        <p class="mt-5 max-w-2xl text-sm leading-relaxed text-ink-dim sm:text-base">
          Tahun 2023, kami punya grup futsal langganan tiap Rabu. Masalahnya klasik: tiap minggu pasti ada aja yang batal,
          terus bingung cari gantinya. Dari situ kepikiran — pasti banyak orang di luar sana yang nasibnya sama:
          pengin olahraga, tapi nggak ada temannya. Ya udah, dibikin aja platformnya.
        </p>
      </div>
    </section>

    <!-- Stats -->
    <section class="border-b border-line">
      <div class="shell grid grid-cols-3 divide-x divide-line">
        <div v-for="s in stats" :key="s.label" class="px-4 py-8 text-center sm:py-10">
          <p class="text-2xl font-extrabold text-mint sm:text-4xl">{{ s.value }}</p>
          <p class="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-dim sm:text-xs">{{ s.label }}</p>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="border-b border-line">
      <div class="shell py-16 sm:py-24">
        <div class="max-w-2xl">
          <p class="eyebrow">Yang kami pegang</p>
          <h2 class="display mt-3 text-3xl sm:text-5xl">Olahraga buat semua, bukan buat yang jago doang.</h2>
        </div>

        <div class="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
          <div
            v-for="v in values"
            :key="v.title"
            class="group bg-abyss p-7 transition-colors duration-300 hover:bg-abyss-2 sm:p-8"
          >
            <span class="grid h-12 w-12 place-items-center rounded-lg bg-abyss-3 text-xl text-mint transition-transform duration-300 group-hover:-rotate-6">
              <i :class="v.icon" aria-hidden="true"></i>
            </span>
            <h3 class="mt-5 text-lg font-bold">{{ v.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-dim">{{ v.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team + mission -->
    <section class="bg-abyss-2">
      <div class="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div>
          <h2 class="display text-3xl sm:text-5xl">Tim di balik layarnya</h2>
          <p class="mt-4 max-w-lg text-sm leading-relaxed text-ink-dim">
            Kami tim kecil isi 4 orang, semuanya hobi olahraga tapi nggak ada yang jago-jago amat.
            Ada yang bagian ngurus lapangan, ada yang bagian balesin chat, ada yang bagian mastiin web ini jalan.
          </p>

          <div class="mt-8 grid gap-3 sm:grid-cols-2">
            <div
              v-for="p in team"
              :key="p.name"
              class="flex items-center gap-4 rounded-lg border border-line bg-abyss p-4"
            >
              <span class="grid h-12 w-12 shrink-0 place-items-center rounded-full text-sm font-extrabold text-abyss" :style="{ background: p.color }">
                {{ p.initials }}
              </span>
              <div class="min-w-0">
                <p class="truncate text-sm font-bold">{{ p.name }}</p>
                <p class="text-xs text-ink-dim">{{ p.role }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="rounded-lg bg-mint p-8 text-abyss sm:p-10">
          <h2 class="display text-3xl sm:text-4xl">Maunya sih simpel.</h2>
          <ul class="mt-6 space-y-4 text-sm font-medium">
            <li v-for="m in misi" :key="m" class="flex gap-3">
              <span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-abyss text-[10px] text-mint">
                <i class="fa-solid fa-check" aria-hidden="true"></i>
              </span>
              {{ m }}
            </li>
          </ul>
          <RouterLink to="/cari-lawan" class="btn-dark mt-8">
            Ikut main bareng <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { heroPhoto, HERO_WIDTH, HERO_HEIGHT } from '../data/photos'

const stats = [
  { value: '2.400+', label: 'member aktif' },
  { value: '128', label: 'sesi tiap minggu' },
  { value: '14', label: 'kota terjangkau' }
]
const values = [
  { icon: 'fa-solid fa-handshake', title: 'Semua boleh ikut', text: 'Mau pemula kek, mau udah jago kek, semua ada tempatnya. Nggak ada yang diketawain cuma karena baru belajar.' },
  { icon: 'fa-solid fa-receipt', title: 'Harga apa adanya', text: 'Iuran ditulis jelas di depan, nggak ada biaya siluman. Kalau gratis ya ditulis gratis, kalau bayar ya ditulis buat apa aja.' },
  { icon: 'fa-solid fa-shield-halved', title: 'Aman & sopan', text: 'Tiap sesi ada penanggung jawabnya. Yang rusuh atau nggak sopan langsung dikeluarin, nggak pake drama.' }
]
const team = [
  { name: 'Dika Ramadhan', role: 'Koordinator lapangan & futsal', initials: 'DR', color: '#3fe0c5' },
  { name: 'Rani Puspita', role: 'Komunitas badminton & lari', initials: 'RP', color: '#b9f8ec' },
  { name: 'Yoga Saputra', role: 'Ngurus web & pendaftaran', initials: 'YS', color: '#9dc3bb' },
  { name: 'Sinta Dewi', role: 'Voli, yoga & member baru', initials: 'SD', color: '#6ee7d3' }
]
const misi = [
  'Bikin olahraga bareng segampang pesen kopi — buka, pilih, datang.',
  'Tiap kecamatan punya minimal satu sesi rutin yang bisa diikutin siapa aja.',
  'Nggak ada orang yang batal olahraga cuma gara-gara nggak ada temannya.'
]
</script>
