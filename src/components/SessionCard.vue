<template>
  <article
    class="group bg-[#EDF2E7] rounded-3xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 ease-sport flex flex-col"
  >
    <div class="flex items-start justify-between gap-3">
      <span
        class="w-12 h-12 rounded-2xl grid place-items-center text-white text-xl shadow-sm group-hover:scale-110 transition-transform duration-300"
        :style="{ background: session.tint }"
      >
        <i :class="session.icon"></i>
      </span>
      <span class="text-[11px] font-bold px-3 h-7 inline-flex items-center rounded-full"
        :class="sisa <= 3 ? 'bg-orange-100 text-orange-700' : 'bg-[#14532D]/10 text-[#14532D]'">
        <i class="fa-solid fa-fire mr-1.5" v-if="sisa <= 3"></i>Sisa {{ sisa }} slot
      </span>
    </div>

    <p class="mt-4 text-[11px] font-bold uppercase tracking-widest" :style="{ color: session.tint }">
      {{ session.sport }} • {{ session.level }}
    </p>
    <h3 class="mt-1 font-bold text-lg leading-snug text-[#152219]">{{ session.title }}</h3>

    <div class="mt-3 space-y-1.5 text-[13px] font-medium text-[#152219]/65">
      <p><i class="fa-solid fa-location-dot w-4 text-center mr-1.5 text-[#15803D]"></i>{{ session.location }}</p>
      <p><i class="fa-solid fa-calendar-day w-4 text-center mr-1.5 text-[#15803D]"></i>{{ session.day }}, {{ session.time }}</p>
    </div>

    <div class="mt-4">
      <div class="flex justify-between text-[11px] font-bold text-[#152219]/55 mb-1.5">
        <span>{{ session.joined }}/{{ session.quota }} ikut</span>
        <span>{{ percent }}%</span>
      </div>
      <div class="h-2 rounded-full bg-[#14532D]/10 overflow-hidden">
        <div class="h-full rounded-full bg-gradient-to-r from-[#15803D] to-lime-400 transition-all duration-500" :style="{ width: percent + '%' }"></div>
      </div>
    </div>

    <div class="mt-4 pt-4 border-t border-[#14532D]/10 flex items-center justify-between">
      <p class="font-extrabold text-[#14532D]">{{ formatRupiah(session.price) }}<span class="block text-[11px] font-medium text-[#152219]/50">per kedatangan</span></p>
      <RouterLink
        :to="'/detail/' + session.id"
        class="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#14532D] text-white text-[13px] font-bold hover:bg-[#15803D] hover:shadow-md active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
      >
        Lihat <i class="fa-solid fa-arrow-right text-xs group-hover:translate-x-0.5 transition-transform"></i>
      </RouterLink>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { formatRupiah } from '../data/sessions'

const props = defineProps({ session: { type: Object, required: true } })
const sisa = computed(() => Math.max(props.session.quota - props.session.joined, 0))
const percent = computed(() => Math.round((props.session.joined / props.session.quota) * 100))
</script>
