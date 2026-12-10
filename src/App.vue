<template>
  <div class="flex min-h-screen flex-col bg-abyss text-ink">
    <a href="#main-konten" class="skip-link">Lewati ke konten utama</a>
    <AppHeader />
    <main id="main-konten" tabindex="-1" class="flex-1 focus:outline-none">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { loadSessions } from './data/store'

onMounted(() => loadSessions())
</script>
