import { config, hasSupabase } from './config'

// Client dibuat malas (lazy) supaya @supabase/supabase-js hanya diunduh
// kalau kredensial memang diisi. Mode demo tetap ringan.
let clientPromise = null

export function getSupabase() {
  if (!hasSupabase) return Promise.resolve(null)
  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(config.supabaseUrl, config.supabaseAnonKey)
    )
  }
  return clientPromise
}
