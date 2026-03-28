import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function getArcana() {
  const { data, error } = await supabase
    .from('arcana')
    .select('*')
    .order('number', { ascending: true })
  if (error) throw error
  return data
}

export async function getArcanaBySlug(slug: string) {
  const { data, error } = await supabase
    .from('arcana')
    .select('*')
    .eq('slug', slug)
    .single()
  if (error) throw error
  return data
}
