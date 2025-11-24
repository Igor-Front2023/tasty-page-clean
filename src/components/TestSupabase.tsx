import { supabase } from '@/lib/supabase'

export const TestSupabase = () => {
  const testConnection = async () => {
    try {
      const { data, error } = await supabase.from('products').select('count')
      console.log('Supabase connection test:', data, error)
    } catch (err) {
      console.error('Connection failed:', err)
    }
  }

  return (
    <button onClick={testConnection} className="p-2 bg-blue-500 text-white">
      Test Supabase Connection
    </button>
  )
}
