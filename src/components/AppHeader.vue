<template>
  <header class="sticky top-0 z-40">
    <div class="bg-[#14532D] text-lime-200 text-center text-xs sm:text-sm font-semibold py-2 px-4">
      <i class="fa-solid fa-whistle mr-2"></i>Udah 2.400+ orang nemu teman mainnya di sini — giliran kamu.
    </div>
    <nav class="bg-[#F4F6F1]/90 backdrop-blur border-b border-[#14532D]/10">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <RouterLink to="/" class="flex items-center gap-2.5 group">
          <span class="w-10 h-10 rounded-2xl bg-[#14532D] text-lime-300 grid place-items-center text-lg shadow-sm group-hover:scale-105 group-active:scale-95 transition-transform duration-300 ease-sport">
            <i class="fa-solid fa-volleyball"></i>
          </span>
          <span class="leading-tight">
            <span class="block font-extrabold text-lg tracking-tight text-[#152219]">SportMate</span>
            <span class="block text-[11px] font-medium text-[#152219]/55 -mt-0.5">cari teman olahraga</span>
          </span>
        </RouterLink>

        <div class="hidden md:flex items-center gap-1 text-sm font-semibold">
          <RouterLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="px-4 h-10 inline-flex items-center rounded-full transition-all duration-300 ease-sport active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
            :class="isActive(link.to)
              ? 'bg-[#14532D] text-white shadow-sm'
              : 'text-[#152219]/70 hover:bg-[#14532D]/10 hover:text-[#14532D]'"
          >
            {{ link.label }}
          </RouterLink>
        </div>

        <div class="hidden md:block">
          <RouterLink
            to="/cari-lawan"
            class="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-lime-300 text-[#152219] text-sm font-bold shadow-sm hover:bg-lime-200 hover:shadow-md active:scale-95 transition-all duration-300 ease-sport focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
          >
            <i class="fa-solid fa-magnifying-glass"></i> Cari Sesi Main
          </RouterLink>
        </div>

        <button
          @click="open = !open"
          class="md:hidden w-11 h-11 grid place-items-center rounded-full hover:bg-[#14532D]/10 active:scale-95 transition-all"
          aria-label="Buka menu navigasi"
          :aria-expanded="open"
        >
          <i :class="open ? 'fa-solid fa-xmark text-xl' : 'fa-solid fa-bars text-xl'" class="text-[#14532D]"></i>
        </button>
      </div>

      <transition name="menu">
        <div v-if="open" class="md:hidden border-t border-[#14532D]/10 bg-[#F4F6F1] px-4 py-3 space-y-1">
          <RouterLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            @click="open = false"
            class="flex items-center gap-3 px-4 h-12 rounded-2xl text-sm font-semibold transition-colors"
            :class="isActive(link.to) ? 'bg-[#14532D] text-white' : 'text-[#152219]/75 hover:bg-[#14532D]/10'"
          >
            <i :class="link.icon" class="w-5 text-center"></i> {{ link.label }}
          </RouterLink>
          <RouterLink
            to="/cari-lawan"
            @click="open = false"
            class="flex items-center justify-center gap-2 h-12 rounded-full bg-lime-300 font-bold text-sm mt-2 active:scale-95 transition-transform"
          >
            <i class="fa-solid fa-magnifying-glass"></i> Cari Sesi Main
          </RouterLink>
        </div>
      </transition>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const open = ref(false)

const links = [
  { to: '/', label: 'Beranda', icon: 'fa-solid fa-house' },
  { to: '/tentang', label: 'Tentang', icon: 'fa-solid fa-circle-info' },
  { to: '/cari-lawan', label: 'Cari Sesi', icon: 'fa-solid fa-magnifying-glass' },
  { to: '/kontak', label: 'Kontak', icon: 'fa-solid fa-envelope' }
]

function isActive(to) {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}
</script>

<style scoped>
.menu-enter-active, .menu-leave-active { transition: opacity .2s ease, transform .2s ease; }
.menu-enter-from, .menu-leave-to { opacity: 0; transform: translateY(-6px); }
</style>
