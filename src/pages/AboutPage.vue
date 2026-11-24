<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
    <div class="relative overflow-hidden rounded-[28px] sm:rounded-[40px] bg-[#EDF2E7] p-8 sm:p-14 shadow-sm">
      <div class="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-lime-300/50 blur-3xl" aria-hidden="true"></div>
      <div class="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#15803D]/20 blur-3xl" aria-hidden="true"></div>
      <div class="relative max-w-2xl">
        <p class="text-xs font-bold uppercase tracking-widest text-[#15803D]">Tentang SportMate</p>
        <h1 class="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
          Berawal dari grup futsal yang <span class="text-[#15803D]">selalu kurang orang.</span>
        </h1>
        <p class="mt-4 text-sm sm:text-base leading-relaxed text-[#152219]/65">
          Tahun 2023, kami punya grup futsal langganan tiap Rabu. Masalahnya klasik: tiap minggu pasti ada aja yang batal,
          terus bingung cari gantinya. Dari situ kepikiran — pasti banyak orang di luar sana yang nasibnya sama:
          pengin olahraga, tapi nggak ada temannya. Ya udah, dibikin aja platformnya.
        </p>
      </div>
      <div class="relative mt-8 grid grid-cols-3 gap-3 max-w-lg">
        <div v-for="s in stats" :key="s.label" class="bg-[#F4F6F1] rounded-2xl p-4 text-center shadow-sm">
          <p class="font-extrabold text-xl sm:text-2xl text-[#14532D]">{{ s.value }}</p>
          <p class="text-[11px] sm:text-xs font-semibold text-[#152219]/55 mt-0.5">{{ s.label }}</p>
        </div>
      </div>
    </div>

    <div class="mt-10 grid gap-4 md:grid-cols-3">
      <div v-for="v in values" :key="v.title" class="bg-[#EDF2E7] rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300">
        <span class="w-12 h-12 rounded-2xl grid place-items-center bg-[#14532D] text-lime-300 text-xl">
          <i :class="v.icon"></i>
        </span>
        <h2 class="mt-4 font-bold text-lg">{{ v.title }}</h2>
        <p class="mt-1.5 text-sm leading-relaxed text-[#152219]/60">{{ v.text }}</p>
      </div>
    </div>

    <div class="mt-10 grid gap-8 md:grid-cols-2 items-start">
      <div>
        <h2 class="text-2xl font-extrabold tracking-tight">Tim di balik layarnya</h2>
        <p class="mt-2 text-sm leading-relaxed text-[#152219]/60">
          Kami tim kecil isi 5 orang, semuanya hobi olahraga tapi nggak ada yang jago-jago amat.
          Ada yang bagian ngurus lapangan, ada yang bagian balesin chat, ada yang bagian mastiin web ini jalan.
        </p>
        <div class="mt-5 space-y-3">
          <div v-for="p in team" :key="p.name" class="flex items-center gap-4 bg-[#EDF2E7] rounded-2xl p-4 shadow-sm">
            <span class="w-12 h-12 rounded-full grid place-items-center font-extrabold text-white shrink-0" :style="{ background: p.color }">{{ p.initials }}</span>
            <div>
              <p class="font-bold text-sm">{{ p.name }}</p>
              <p class="text-xs text-[#152219]/55">{{ p.role }}</p>
            </div>
          </div>
        </div>
      </div>
      <div class="bg-[#14532D] text-white rounded-[28px] p-8 shadow-lg relative overflow-hidden">
        <div class="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-lime-300/20 blur-3xl" aria-hidden="true"></div>
        <h2 class="relative text-2xl font-extrabold tracking-tight">Maunya sih simpel</h2>
        <ul class="relative mt-4 space-y-3 text-sm text-white/80">
          <li v-for="m in misi" :key="m" class="flex gap-3">
            <span class="mt-0.5 w-6 h-6 shrink-0 grid place-items-center rounded-full bg-lime-300 text-[#14532D] text-xs"><i class="fa-solid fa-check"></i></span>
            {{ m }}
          </li>
        </ul>
        <RouterLink to="/cari-lawan"
          class="relative mt-6 inline-flex items-center gap-2 h-12 px-7 rounded-full bg-lime-300 text-[#152219] text-sm font-extrabold hover:bg-lime-200 active:scale-95 transition-all">
          Ikut main bareng <i class="fa-solid fa-arrow-right"></i>
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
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
  { name: 'Dika Ramadhan', role: 'Koordinator lapangan & futsal', initials: 'DR', color: '#15803D' },
  { name: 'Rani Puspita', role: 'Komunitas badminton & lari', initials: 'RP', color: '#0E7490' },
  { name: 'Yoga Saputra', role: 'Ngurus web & pendaftaran', initials: 'YS', color: '#EA580C' },
  { name: 'Sinta Dewi', role: 'Voli, yoga & member baru', initials: 'SD', color: '#BE185D' }
]
const misi = [
  'Bikin olahraga bareng segampang pesen kopi — buka, pilih, datang.',
  'Tiap kecamatan punya minimal satu sesi rutin yang bisa diikutin siapa aja.',
  'Nggak ada orang yang batal olahraga cuma gara-gara nggak ada temannya.'
]
</script>
