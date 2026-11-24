// Semua konfigurasi opsional dibaca dari file .env (lihat .env.example).
// Kalau kosong, aplikasi tetap jalan pakai data contoh — jadi aman buat demo.
const env = import.meta.env

export const config = {
  supabaseUrl: env.VITE_SUPABASE_URL || '',
  supabaseAnonKey: env.VITE_SUPABASE_ANON_KEY || '',
  formspreeContactId: env.VITE_FORMSPREE_CONTACT_ID || '',
  formspreeJoinId: env.VITE_FORMSPREE_JOIN_ID || '',
  // Kontak admin — ganti lewat .env tanpa perlu ubah kode.
  whatsapp: env.VITE_WHATSAPP || '081234567890',
  email: env.VITE_CONTACT_EMAIL || 'halo@sportmate.id',
  instagram: env.VITE_INSTAGRAM || 'sportmate.id'
}

export const hasSupabase = Boolean(config.supabaseUrl && config.supabaseAnonKey)
export const hasFormspree = Boolean(config.formspreeContactId || config.formspreeJoinId)
