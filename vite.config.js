import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // base './' bikin aset pakai path relatif, jadi aman di-host di subfolder
  // (mis. GitHub Pages: https://user.github.io/nama-repo/)
  base: './',
  plugins: [vue(), tailwindcss()]
})
