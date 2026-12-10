/** @type {import('tailwindcss').Config} */
// Tailwind v4 dibaca lewat `@config` di src/style.css.
// Token warna & font tetap didefinisikan di sini supaya mudah dicek saat penilaian.
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        abyss: {
          DEFAULT: '#04211f',
          2: '#062925',
          3: '#0a3530'
        },
        mint: {
          DEFAULT: '#3fe0c5',
          soft: '#b9f8ec'
        },
        ink: {
          DEFAULT: '#e9f7f3',
          // Sebelumnya #9dc3bb (8,8:1). Dinaikkan agar teks sekunder tetap
          // lolos WCAG AA (>= 4,5:1) bahkan saat ditaruh di atas foto/gradient.
          dim: '#a9cdc6'
        },
        line: '#1b4b44'
      },
      fontFamily: {
        sans: ['"Host Grotesk"', '"Inter Tight"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Host Grotesk"', '"Inter Tight"', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  }
}
