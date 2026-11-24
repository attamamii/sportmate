<template>
  <section class="max-w-6xl mx-auto px-4 sm:px-6 mt-14 sm:mt-20">
    <div class="relative overflow-hidden rounded-[28px] sm:rounded-[40px] bg-[#0C3B21] text-white p-8 sm:p-12 shadow-lg">
      <div class="absolute -top-20 right-10 w-72 h-72 rounded-full bg-lime-300/20 blur-3xl" aria-hidden="true"></div>
      <div class="absolute -bottom-24 left-0 w-80 h-80 rounded-full bg-orange-500/20 blur-3xl" aria-hidden="true"></div>
      <div class="relative flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p class="text-xs font-bold uppercase tracking-widest text-lime-300">Kata mereka</p>
          <h2 class="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight">Yang awalnya coba-coba,<br class="hidden sm:block" /> sekarang malah nagih</h2>
        </div>
        <div class="flex items-center gap-2 text-sm font-bold">
          <span class="flex text-lime-300" aria-hidden="true">
            <i class="fa-solid fa-star" v-for="n in 5" :key="n"></i>
          </span>
          4.9/5 dari 800+ ulasan
        </div>
      </div>
      <div class="relative mt-8 grid gap-4 md:grid-cols-3">
        <figure
          v-for="t in testimonials"
          :key="t.name"
          class="bg-white/10 border border-white/10 backdrop-blur-sm rounded-3xl p-6 hover:bg-white/15 hover:scale-[1.02] transition-all duration-300"
        >
          <div class="flex text-lime-300 text-xs gap-0.5" aria-label="Rating 5 dari 5">
            <i class="fa-solid fa-star" v-for="n in 5" :key="n"></i>
          </div>
          <blockquote class="mt-3 text-sm leading-relaxed text-white/85">“{{ t.text }}”</blockquote>
          <figcaption class="mt-5 flex items-center gap-3">
            <span class="w-11 h-11 rounded-full bg-lime-300 text-[#14532D] grid place-items-center font-extrabold text-sm">{{ t.initials }}</span>
            <span>
              <span class="block font-bold text-sm">{{ t.name }}</span>
              <span class="block text-xs text-white/55">{{ t.role }}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup>
import { testimonials } from '../data/sessions'
</script>
