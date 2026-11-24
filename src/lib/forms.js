import { config, hasSupabase } from './config'
import { getSupabase } from './supabase'

const SESSION_FULL = 'SESSION_FULL'

async function postToFormspree(id, payload) {
  const res = await fetch(`https://formspree.io/f/${id}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error(`Formspree menolak pengiriman (HTTP ${res.status}).`)
}

function friendlyError(message) {
  if (message?.includes(SESSION_FULL)) return 'Slot sesi ini sudah penuh. Coba sesi lain, ya.'
  return 'Gagal mengirim data. Cek koneksi internet lalu coba lagi.'
}

/**
 * Daftar ke sebuah sesi.
 * Prioritas: Supabase (sumber data asli) -> Formspree -> mode demo.
 * @returns {Promise<{ok: boolean, demo?: boolean, error?: string}>}
 */
export async function sendJoinRequest({ session, name, whatsapp, level }) {
  const payload = {
    _subject: `Pendaftaran sesi: ${session.title}`,
    sesi: session.title,
    sesi_id: session.id,
    jadwal: `${session.day}, ${session.time}`,
    lokasi: session.location,
    nama: name,
    whatsapp,
    level,
    _gotcha: ''
  }

  const client = await getSupabase()
  if (client) {
    const { error } = await client.from('session_participants').insert({
      session_id: session.id,
      name,
      whatsapp,
      level
    })
    if (error) return { ok: false, error: friendlyError(error.message) }

    // Notifikasi email sifatnya opsional; kalau gagal, pendaftaran tetap sah.
    if (config.formspreeJoinId) {
      postToFormspree(config.formspreeJoinId, payload).catch(() => {})
    }
    return { ok: true }
  }

  if (config.formspreeJoinId) {
    try {
      await postToFormspree(config.formspreeJoinId, payload)
      return { ok: true }
    } catch (err) {
      return { ok: false, error: friendlyError(err.message) }
    }
  }

  // Belum ada backend sama sekali: tetap kasih pengalaman "berhasil" tapi
  // tandai demo supaya tidak dianggap data tersimpan.
  return { ok: true, demo: true }
}

/**
 * Kirim pesan dari halaman kontak.
 * @returns {Promise<{ok: boolean, demo?: boolean, error?: string}>}
 */
export async function sendContactMessage({ name, email, topic, message }) {
  const payload = {
    _subject: `Pesan kontak: ${topic}`,
    nama: name,
    email,
    keperluan: topic,
    pesan: message,
    _gotcha: ''
  }

  const client = await getSupabase()
  if (client) {
    const { error } = await client.from('contact_messages').insert({
      name,
      email,
      topic,
      message
    })
    if (error) return { ok: false, error: friendlyError(error.message) }

    if (config.formspreeContactId) {
      postToFormspree(config.formspreeContactId, payload).catch(() => {})
    }
    return { ok: true }
  }

  if (config.formspreeContactId) {
    try {
      await postToFormspree(config.formspreeContactId, payload)
      return { ok: true }
    } catch (err) {
      return { ok: false, error: friendlyError(err.message) }
    }
  }

  return { ok: true, demo: true }
}

export { hasSupabase }
