<template>
  <header class="sticky top-0 z-50">
    <!-- Announcement bar -->
    <div class="bg-mint text-abyss">
      <div class="shell flex h-9 items-center justify-center gap-2 text-center text-[11px] font-semibold sm:text-xs">
        <i class="fa-solid fa-bolt" aria-hidden="true"></i>
        <span>2.400+ orang udah nemu teman mainnya — giliran kamu.</span>
        <RouterLink
          to="/cari-lawan"
          class="hidden items-center gap-1 underline decoration-abyss/40 underline-offset-2 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abyss sm:inline-flex"
        >
          Mulai <i class="fa-solid fa-arrow-right text-[9px]" aria-hidden="true"></i>
        </RouterLink>
      </div>
    </div>

    <!-- Capsule header -->
    <div class="border-b border-line bg-abyss/85 backdrop-blur-md">
      <div class="shell">
        <nav class="flex h-16 items-center justify-between gap-4 sm:h-[72px]" aria-label="Navigasi utama">
          <RouterLink
            to="/"
            class="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-abyss"
          >
            <span class="grid h-10 w-10 place-items-center rounded-lg bg-mint text-lg text-abyss transition-transform duration-300 group-hover:-rotate-6 group-active:scale-95">
              <i class="fa-solid fa-volleyball" aria-hidden="true"></i>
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
              :aria-current="isActive(link.to) ? 'page' : undefined"
              class="inline-flex h-9 items-center rounded-full px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-abyss"
              :class="isActive(link.to)
                ? 'bg-mint text-abyss'
                : 'text-ink-dim hover:bg-abyss-3 hover:text-ink'"
            >
              {{ link.label }}
            </RouterLink>
          </div>

          <div class="hidden md:block">
            <RouterLink to="/cari-lawan" class="btn-primary h-10 px-5">
              <i class="fa-solid fa-magnifying-glass text-xs" aria-hidden="true"></i> Cari Sesi
            </RouterLink>
          </div>

          <button
            id="tombol-menu"
            type="button"
            @click="toggleMenu"
            class="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-mint hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-abyss active:scale-95 md:hidden"
            :aria-label="open ? 'Tutup menu navigasi' : 'Buka menu navigasi'"
            :aria-expanded="open"
            aria-controls="menu-mobile"
          >
            <i :class="open ? 'fa-solid fa-xmark text-lg' : 'fa-solid fa-bars text-lg'" aria-hidden="true"></i>
          </button>
        </nav>

        <transition name="menu">
          <div
            v-if="open"
            id="menu-mobile"
            class="mb-3 rounded-lg border border-line bg-abyss-2 p-2 md:hidden"
          >
            <RouterLink
              v-for="link in links"
              :key="link.to"
              :to="link.to"
              :aria-current="isActive(link.to) ? 'page' : undefined"
              @click="closeMenu"
              class="flex h-11 items-center gap-3 rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mint"
              :class="isActive(link.to) ? 'bg-mint text-abyss' : 'text-ink-dim hover:bg-abyss-3 hover:text-ink'"
            >
              <i :class="link.icon" class="w-5 text-center text-xs" aria-hidden="true"></i> {{ link.label }}
            </RouterLink>
            <RouterLink
              to="/cari-lawan"
              @click="closeMenu"
              class="btn-primary mt-2 w-full"
            >
              <i class="fa-solid fa-magnifying-glass text-xs" aria-hidden="true"></i> Cari Sesi Main
            </RouterLink>
          </div>
        </transition>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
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

function toggleMenu() {
  open.value = !open.value
}

function closeMenu() {
  open.value = false
}

// Escape menutup menu dan mengembalikan fokus ke tombol pemicu (WCAG 2.1.2).
function onKeydown(event) {
  if (event.key !== 'Escape' || !open.value) return
  closeMenu()
  document.getElementById('tombol-menu')?.focus()
}

// Kalau layar dibesarkan ke desktop, dropdown mobile tidak boleh "nyangkut" terbuka.
function onResize() {
  if (open.value && window.innerWidth >= 768) closeMenu()
}

// Navigasi lewat link mana pun otomatis menutup menu.
watch(() => route.fullPath, closeMenu)

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
})
</script>
