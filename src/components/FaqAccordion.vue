<template>
  <section class="border-b border-line" aria-labelledby="faq-title">
    <div class="shell py-16 sm:py-24">
      <div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div class="h-fit lg:sticky lg:top-28">
          <p class="eyebrow">Masih mikir-mikir?</p>
          <h2 id="faq-title" class="display mt-3 text-3xl sm:text-5xl">Yang sering ditanyain</h2>
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-ink-dim">
            Belum ketemu jawabannya? Tanya langsung aja, adminnya manusia kok — bukan bot.
          </p>
          <RouterLink to="/kontak" class="btn-ghost mt-6">
            Tanya admin <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
          </RouterLink>
        </div>

        <div class="border-t border-line">
          <div v-for="(f, i) in faqs" :key="f.q" class="border-b border-line">
            <h3 class="m-0">
              <button
                :id="'faq-trigger-' + i"
                type="button"
                @click="openIndex = openIndex === i ? -1 : i"
                class="group flex w-full items-center justify-between gap-6 py-6 text-left transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mint active:scale-[0.995]"
                :aria-expanded="openIndex === i"
                :aria-controls="'faq-panel-' + i"
              >
                <span class="text-base font-semibold transition-colors group-hover:text-mint sm:text-lg">{{ f.q }}</span>
                <span
                  aria-hidden="true"
                  class="grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300"
                  :class="openIndex === i
                    ? 'rotate-45 border-mint bg-mint text-abyss'
                    : 'border-line text-mint group-hover:border-mint'"
                >
                  <i class="fa-solid fa-plus text-xs" aria-hidden="true"></i>
                </span>
              </button>
            </h3>
            <transition name="faq">
              <div
                v-if="openIndex === i"
                :id="'faq-panel-' + i"
                role="region"
                :aria-labelledby="'faq-trigger-' + i"
                class="pr-12 text-sm leading-relaxed text-ink-dim"
              >
                <p class="pb-6">{{ f.a }}</p>
              </div>
            </transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { faqs } from '../data/sessions'

const openIndex = ref(0)
</script>
