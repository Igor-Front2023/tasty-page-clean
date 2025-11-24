import { createClient } from "@supabase/supabase-js"

// ⚠️ Только import.meta.env, а не process.env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("❌ Supabase: переменные окружения не заданы. Проверь .env файл")
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

