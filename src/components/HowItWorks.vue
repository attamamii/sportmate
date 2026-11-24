<template>
  <section class="max-w-6xl mx-auto px-4 sm:px-6 mt-14 sm:mt-20">
    <div class="text-center max-w-xl mx-auto">
      <p class="text-xs font-bold uppercase tracking-widest text-[#15803D]">Gampang banget</p>
      <h2 class="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight">Dari rebahan sampai keringatan, 3 langkah doang</h2>
    </div>
    <div class="mt-8 grid gap-4 md:grid-cols-3">
      <div
        v-for="(s, i) in steps"
        :key="s.title"
        class="group relative bg-[#EDF2E7] rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 overflow-hidden"
      >
        <span class="font-extrabold text-6xl text-[#14532D]/10 group-hover:text-[#14532D]/20 transition-colors absolute top-4 right-6" aria-hidden="true">0{{ i + 1 }}</span>
        <span class="relative w-12 h-12 rounded-2xl grid place-items-center bg-[#14532D] text-lime-300 text-xl group-hover:scale-110 transition-transform duration-300">
          <i :class="s.icon"></i>
          <span class="absolute inset-0 rounded-2xl bg-lime-300/40 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true"></span>
        </span>
        <h3 class="relative mt-4 font-bold text-lg">{{ s.title }}</h3>
        <p class="relative mt-1.5 text-sm leading-relaxed text-[#152219]/60">{{ s.text }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  { icon: 'fa-solid fa-magnifying-glass', title: '1. Cari yang cocok', text: 'Filter berdasar olahraga, hari, atau lokasi. Semua info ditulis jelas: harga, sisa slot, sampai level mainnya.' },
  { icon: 'fa-solid fa-ticket', title: '2. Amankan slot kamu', text: 'Klik ikut, isi nama, langsung masuk grup. Nggak pake ribet, nggak perlu kenalan dulu sama admin.' },
  { icon: 'fa-solid fa-champagne-glasses', title: '3. Datang & main', text: 'Tinggal datang bawa diri dan perlengkapan. Pulangnya biasanya nambah teman, kadang nambah jadwal nongkrong juga.' }
]
</script>
