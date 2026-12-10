// Foto olahraga lokal (WebP, sudah diunduh dari Unsplash & dikompres).
// Semua file ada di public/assets/images, jadi tidak bergantung CDN pihak ketiga.
// Wrapper tetap memakai gradient fallback (lihat .photo-frame) kalau gambar gagal load.
const BASE = import.meta.env.BASE_URL || '/'

// Ukuran intrinsik dipakai untuk atribut width/height supaya layout tidak bergeser (CLS).
export const IMAGE_WIDTH = 900
export const IMAGE_HEIGHT = 600
export const HERO_WIDTH = 1920
export const HERO_HEIGHT = 1080

const photos = {
  Futsal: 'futsal.webp',
  Badminton: 'badminton.webp',
  Lari: 'lari.webp',
  Basket: 'basket.webp',
  Voli: 'voli.webp',
  Sepeda: 'sepeda.webp',
  Renang: 'renang.webp',
  'Tenis Meja': 'tenis-meja.webp',
  Yoga: 'yoga.webp'
}

const FALLBACK = 'olahraga.webp'

function asset(file) {
  return `${BASE}assets/images/${file}`
}

export const heroPhoto = asset('hero-olahraga.webp')

// Parameter width dipertahankan agar pemanggil lama tidak perlu diubah.
export function sportPhoto(sport, _width = IMAGE_WIDTH) {
  return asset(photos[sport] || FALLBACK)
}

// Empat foto untuk galeri "arena" di beranda.
export const gallerySports = ['Futsal', 'Basket', 'Renang', 'Yoga']
