<template>
  <article class="group flex flex-col overflow-hidden rounded-lg border border-line bg-abyss-2 transition-all duration-300 hover:border-mint/50">
    <div class="photo-frame relative aspect-[16/10] overflow-hidden">
      <img
        :src="photo"
        :alt="'Ilustrasi sesi ' + session.sport + ' di ' + session.location"
        :width="IMAGE_WIDTH"
        :height="IMAGE_HEIGHT"
        class="h-full w-full object-cover opacity-75 transition-all duration-500 group-hover:scale-105 group-hover:opacity-95"
        loading="lazy"
        decoding="async"
      />
      <template v-if="showBadges">
        <div class="absolute inset-0 bg-gradient-to-t from-abyss-2 via-abyss-2/20 to-transparent"></div>

        <span class="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-abyss/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-mint backdrop-blur">
          <i :class="session.icon" aria-hidden="true"></i> {{ session.sport }}
        </span>
        <span
          class="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold backdrop-blur"
          :class="sisa <= 3 ? 'bg-orange-500 text-abyss' : 'bg-abyss/75 text-ink'"
        >
          <i v-if="sisa <= 3" class="fa-solid fa-fire" aria-hidden="true"></i>Sisa {{ sisa }}
        </span>

        <p class="absolute bottom-3 left-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-mint">
          {{ session.level }}
        </p>
      </template>
    </div>

    <div class="flex flex-1 flex-col p-5">
      <h3 class="text-lg font-bold leading-snug text-ink transition-colors group-hover:text-mint">{{ session.title }}</h3>

      <div class="mt-3 space-y-1.5 text-[13px] font-medium text-ink-dim">
        <p class="flex items-center gap-2"><i class="fa-solid fa-location-dot w-4 text-center text-mint" aria-hidden="true"></i>{{ session.location }}</p>
        <p class="flex items-center gap-2"><i class="fa-solid fa-calendar-day w-4 text-center text-mint" aria-hidden="true"></i>{{ session.day }}, {{ session.time }}</p>
      </div>

      <div class="mt-4">
        <div class="mb-1.5 flex justify-between text-[10px] font-bold uppercase tracking-wider text-ink-dim">
          <span>{{ session.joined }}/{{ session.quota }} ikut</span>
          <span>{{ percent }}%</span>
        </div>
        <div
          class="h-1.5 overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          :aria-label="'Kuota sesi ' + session.title"
          :aria-valuenow="session.joined"
          aria-valuemin="0"
          :aria-valuemax="session.quota"
        >
          <div class="h-full rounded-full bg-mint transition-all duration-500" :style="{ width: percent + '%' }"></div>
        </div>
      </div>

      <div class="mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
        <p class="text-lg font-extrabold text-ink">
          {{ formatRupiah(session.price) }}
          <span class="block text-[10px] font-medium uppercase tracking-wider text-ink-dim">per kedatangan</span>
        </p>
        <RouterLink
          :to="'/detail/' + session.id"
          class="inline-flex h-10 items-center gap-2 rounded-full bg-mint px-4 text-xs font-bold text-abyss transition-all duration-300 hover:bg-mint-soft active:scale-95"
        >
          Lihat <i class="fa-solid fa-arrow-right text-[10px] transition-transform group-hover:translate-x-0.5" aria-hidden="true"></i>
        </RouterLink>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { formatRupiah } from '../data/sessions'
import { sportPhoto, IMAGE_WIDTH, IMAGE_HEIGHT } from '../data/photos'

const props = defineProps({
  session: { type: Object, required: true },
  showBadges: { type: Boolean, default: true }
})
const sisa = computed(() => Math.max(props.session.quota - props.session.joined, 0))
const percent = computed(() => Math.round((props.session.joined / props.session.quota) * 100))
const photo = computed(() => sportPhoto(props.session.sport, 900))
</script>
