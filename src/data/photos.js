// Foto olahraga (Unsplash) untuk look "Night Swim": fotografi full-bleed.
// Semua gambar punya gradient fallback di wrapper, jadi tetap aman kalau gagal load.
const BASE = 'https://images.unsplash.com/'
const PARAMS = 'auto=format&fit=crop&q=80'

const photos = {
  Futsal: 'photo-1574629810360-7efbbe195018',
  Badminton: 'photo-1626224583764-f87db24ac4ea',
  Lari: 'photo-1552674605-db6ffd4facb5',
  Basket: 'photo-1546519638-68e109498ffc',
  Voli: 'photo-1612872087720-bb876e2e67d1',
  Sepeda: 'photo-1541625602330-2277a4c46182',
  Renang: 'photo-1530549387789-4c1017266635',
  'Tenis Meja': 'photo-1534158914592-062992fbe900',
  Yoga: 'photo-1544367567-0f2fcb009e0b'
}

const FALLBACK = 'photo-1461896836934-ffe607ba8211'

export const heroPhoto = `${BASE}${FALLBACK}?${PARAMS}&w=2000`

export function sportPhoto(sport, width = 1000) {
  const id = photos[sport] || FALLBACK
  return `${BASE}${id}?${PARAMS}&w=${width}`
}

// Empat foto untuk galeri "arena" di beranda.
export const gallerySports = ['Futsal', 'Basket', 'Renang', 'Yoga']
