import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const enableGoogleAuth = import.meta.env.VITE_ENABLE_GOOGLE_AUTH === 'true'

function hasRealSupabaseConfig() {
  if (!url || !anonKey || anonKey === 'your-public-anon-key') return false

  try {
    const parsedUrl = new URL(url)
    return (
      ['http:', 'https:'].includes(parsedUrl.protocol) &&
      parsedUrl.hostname !== 'your-project.supabase.co'
    )
  } catch {
    return false
  }
}

export const isSupabaseConfigured = hasRealSupabaseConfig()
export const isGoogleAuthEnabled = isSupabaseConfigured && enableGoogleAuth

export const supabase = isSupabaseConfigured ? createClient(url, anonKey) : null
