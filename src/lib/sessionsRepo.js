import { getSupabase } from './supabase'

// Kolom di database bernama "description", di UI dipakai "desc".
function toSession(row) {
  return {
    id: row.id,
    sport: row.sport,
    title: row.title,
    location: row.location,
    day: row.day,
    time: row.time,
    level: row.level,
    quota: row.quota,
    joined: row.joined,
    price: row.price,
    coach: row.coach,
    icon: row.icon,
    tint: row.tint,
    desc: row.description,
    notes: row.notes || []
  }
}

/**
 * Ambil daftar sesi dari Supabase.
 * @returns {Promise<Array|null>} null artinya Supabase belum dikonfigurasi.
 */
export async function fetchSessions() {
  const client = await getSupabase()
  if (!client) return null

  const { data, error } = await client
    .from('sessions')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: true })

  if (error) throw new Error(error.message)
  return data.map(toSession)
}
