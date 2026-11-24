import { reactive, ref } from 'vue'
import { sessions as seedSessions } from './sessions'
import { fetchSessions } from '../lib/sessionsRepo'
import { hasSupabase } from '../lib/config'

// Store sesi yang reaktif. Mulai dari data contoh supaya halaman langsung
// terisi, lalu ditimpa data Supabase kalau kredensialnya tersedia.
export const sessions = reactive(seedSessions.map((s) => ({ ...s })))

// 'demo' | 'loading' | 'live' | 'error'
export const sessionsStatus = ref(hasSupabase ? 'loading' : 'demo')

let loaded = false

export async function loadSessions(force = false) {
  if (loaded && !force) return
  if (!hasSupabase) {
    sessionsStatus.value = 'demo'
    return
  }
  sessionsStatus.value = 'loading'
  try {
    const remote = await fetchSessions()
    if (remote && remote.length) {
      sessions.splice(0, sessions.length, ...remote)
      sessionsStatus.value = 'live'
      loaded = true
    } else {
      // Tabel masih kosong: biarkan data contoh tampil, jangan halaman kosong.
      sessionsStatus.value = 'demo'
    }
  } catch (err) {
    console.warn('[SportMate] gagal ambil sesi dari Supabase:', err.message)
    sessionsStatus.value = 'error'
  }
}

/** Naikkan jumlah peserta secara lokal setelah pendaftaran sukses. */
export function bumpJoined(id) {
  const target = sessions.find((s) => s.id === id)
  if (!target) return
  if (target.joined < target.quota) target.joined += 1
}
