<template>
  <section class="max-w-3xl mx-auto px-4 sm:px-6 mt-14 sm:mt-20">
    <div class="text-center">
      <p class="text-xs font-bold uppercase tracking-widest text-[#15803D]">Masih mikir-mikir?</p>
      <h2 class="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight">Yang sering ditanyain</h2>
    </div>
    <div class="mt-6 space-y-3">
      <div
        v-for="(f, i) in faqs"
        :key="f.q"
        class="bg-[#EDF2E7] rounded-3xl shadow-sm overflow-hidden transition-all duration-300"
        :class="openIndex === i ? 'shadow-md' : 'hover:shadow-md'"
      >
        <button
          @click="openIndex = openIndex === i ? -1 : i"
          class="w-full flex items-center justify-between gap-4 text-left p-5 sm:p-6 active:scale-[0.99] transition-transform"
          :aria-expanded="openIndex === i"
        >
          <span class="font-bold text-[15px]">{{ f.q }}</span>
          <span class="shrink-0 w-9 h-9 grid place-items-center rounded-full transition-all duration-300"
            :class="openIndex === i ? 'bg-[#14532D] text-white rotate-45' : 'bg-[#14532D]/10 text-[#14532D]'">
            <i class="fa-solid fa-plus"></i>
          </span>
        </button>
        <transition name="faq">
          <div v-if="openIndex === i" class="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1 text-sm leading-relaxed text-[#152219]/65">
            {{ f.a }}
          </div>
        </transition>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { faqs } from '../data/sessions'

const openIndex = ref(0)
</script>

<style scoped>
.faq-enter-active, .faq-leave-active { transition: opacity .25s ease, transform .25s ease; }
.faq-enter-from, .faq-leave-to { opacity: 0; transform: translateY(-6px); }
</style>
