<template>
  <header class="sticky top-0 z-50">
    <!-- Announcement bar -->
    <div class="bg-mint text-abyss">
      <div class="shell flex h-9 items-center justify-center gap-2 text-center text-[11px] font-semibold sm:text-xs">
        <i class="fa-solid fa-bolt"></i>
        <span>2.400+ orang udah nemu teman mainnya — giliran kamu.</span>
        <RouterLink
          to="/cari-lawan"
          class="hidden items-center gap-1 underline decoration-abyss/40 underline-offset-2 transition-opacity hover:opacity-70 sm:inline-flex"
        >
          Mulai <i class="fa-solid fa-arrow-right text-[9px]"></i>
        </RouterLink>
      </div>
    </div>

    <!-- Capsule header -->
    <div class="border-b border-line bg-abyss/85 backdrop-blur-md">
      <div class="shell">
        <nav class="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <RouterLink to="/" class="group flex items-center gap-2.5">
            <span class="grid h-10 w-10 place-items-center rounded-lg bg-mint text-lg text-abyss transition-transform duration-300 group-hover:-rotate-6 group-active:scale-95">
              <i class="fa-solid fa-volleyball"></i>
            </span>
            <span class="leading-none">
              <span class="block text-lg font-extrabold tracking-tight text-ink">SportMate</span>
              <span class="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.18em] text-ink-dim sm:block">cari teman olahraga</span>
            </span>
          </RouterLink>

          <div class="hidden items-center gap-1 md:flex">
            <RouterLink
              v-for="link in links"
              :key="link.to"
              :to="link.to"
              class="inline-flex h-9 items-center rounded-full px-4 text-sm font-semibold transition-colors duration-200"
              :class="isActive(link.to)
                ? 'bg-mint text-abyss'
                : 'text-ink-dim hover:bg-abyss-3 hover:text-ink'"
            >
              {{ link.label }}
            </RouterLink>
          </div>

          <div class="hidden md:block">
            <RouterLink to="/cari-lawan" class="btn-primary h-10 px-5">
              <i class="fa-solid fa-magnifying-glass text-xs"></i> Cari Sesi
            </RouterLink>
          </div>

          <button
            @click="open = !open"
            class="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-mint hover:text-mint active:scale-95 md:hidden"
            aria-label="Buka menu navigasi"
            :aria-expanded="open"
          >
            <i :class="open ? 'fa-solid fa-xmark text-lg' : 'fa-solid fa-bars text-lg'"></i>
          </button>
        </nav>

        <transition name="menu">
          <div v-if="open" class="mb-3 rounded-lg border border-line bg-abyss-2 p-2 md:hidden">
            <RouterLink
              v-for="link in links"
              :key="link.to"
              :to="link.to"
              @click="open = false"
              class="flex h-11 items-center gap-3 rounded-lg px-4 text-sm font-semibold transition-colors"
              :class="isActive(link.to) ? 'bg-mint text-abyss' : 'text-ink-dim hover:bg-abyss-3 hover:text-ink'"
            >
              <i :class="link.icon" class="w-5 text-center text-xs"></i> {{ link.label }}
            </RouterLink>
            <RouterLink
              to="/cari-lawan"
              @click="open = false"
              class="btn-primary mt-2 w-full"
            >
              <i class="fa-solid fa-magnifying-glass text-xs"></i> Cari Sesi Main
            </RouterLink>
          </div>
        </transition>
      </div>
    </div>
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
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
