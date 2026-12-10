<template>
  <section class="border-b border-line bg-abyss-2">
    <div class="shell py-16 sm:py-24">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="eyebrow">Kata mereka</p>
          <h2 class="display mt-3 max-w-2xl text-3xl sm:text-5xl">Yang awalnya coba-coba, sekarang malah nagih.</h2>
        </div>
        <div class="flex items-center gap-2 text-sm font-semibold text-ink-dim">
          <span class="flex gap-0.5 text-mint" aria-hidden="true">
            <i v-for="n in 5" :key="n" class="fa-solid fa-star text-xs" aria-hidden="true"></i>
          </span>
          4.9/5 dari 800+ ulasan
        </div>
      </div>

      <div class="mt-10 grid gap-4 md:grid-cols-3">
        <figure
          v-for="t in testimonials"
          :key="t.name"
          class="flex flex-col rounded-lg border border-line bg-abyss p-6 transition-colors duration-300 hover:border-mint/40"
        >
          <div class="flex gap-0.5 text-xs text-mint" role="img" aria-label="Rating 5 dari 5">
            <i v-for="n in 5" :key="n" class="fa-solid fa-star" aria-hidden="true"></i>
          </div>
          <blockquote class="mt-4 flex-1 text-sm leading-relaxed text-ink/85">“{{ t.text }}”</blockquote>
          <figcaption class="mt-6 flex items-center gap-3 border-t border-line pt-5">
            <span class="grid h-11 w-11 place-items-center rounded-full bg-mint text-sm font-extrabold text-abyss">{{ t.initials }}</span>
            <span>
              <span class="block text-sm font-bold">{{ t.name }}</span>
              <span class="block text-xs text-ink-dim">{{ t.role }}</span>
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
