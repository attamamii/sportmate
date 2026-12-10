<template>
  <section class="border-b border-line">
    <div class="shell py-16 sm:py-24">
      <div class="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:items-start lg:gap-16">
        <div>
          <p class="eyebrow">Gampang banget</p>
          <h2 class="display mt-3 text-3xl sm:text-5xl">Dari rebahan sampai keringatan.</h2>
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-ink-dim">
            Empat langkah, nggak pakai ribet. Nggak perlu kenalan dulu sama admin, nggak perlu chat panjang.
          </p>
          <RouterLink to="/cari-lawan" class="btn-ghost mt-6">
            Mulai cari sesi <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
          </RouterLink>
        </div>

        <div class="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          <div
            v-for="(s, i) in steps"
            :key="s.title"
            class="group bg-abyss p-6 transition-colors duration-300 hover:bg-abyss-2 sm:p-7"
          >
            <div class="flex items-start justify-between">
              <span class="grid h-10 w-10 place-items-center rounded-lg bg-abyss-3 text-mint transition-transform duration-300 group-hover:-rotate-6">
                <i :class="s.icon" aria-hidden="true"></i>
              </span>
              <span aria-hidden="true" class="text-3xl font-extrabold text-ink-dim/45 transition-colors group-hover:text-mint/70">0{{ i + 1 }}</span>
            </div>
            <h3 class="mt-5 font-bold text-ink">{{ s.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-dim">{{ s.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  { icon: 'fa-solid fa-magnifying-glass', title: 'Cari yang cocok', text: 'Filter berdasar olahraga, hari, atau lokasi. Semua info ditulis jelas: harga, sisa slot, sampai level mainnya.' },
  { icon: 'fa-solid fa-calendar-check', title: 'Cek jadwal & slot', text: 'Lihat hari, jam, tempat, dan sisa kuota. Cocok? Langsung lanjut. Nggak cocok? Tinggal geser ke sesi lain.' },
  { icon: 'fa-solid fa-ticket', title: 'Amankan slot kamu', text: 'Klik ikut, isi nama dan nomor WA, langsung masuk daftar. Konfirmasi dikirim lewat WhatsApp.' },
  { icon: 'fa-solid fa-champagne-glasses', title: 'Datang & main', text: 'Tinggal datang bawa diri dan perlengkapan. Pulangnya biasanya nambah teman, kadang nambah jadwal nongkrong.' }
]
</script>
