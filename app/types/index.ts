export type Theme = 'traditional' | 'artistic' | 'game'

export interface Arcana {
  id: string
  number: number
  slug: string
  name: string
  name_zh: string
  keywords: string[]
  element: string | null
  astrology: string | null
  upright_zh: string | null
  reversed_zh: string | null
  summary_zh: string | null
  created_at: string
}

export interface Source {
  id: string
  slug: string
  name: string
  name_zh: string | null
  description: string | null
}

export interface Deck {
  id: string
  source_id: string
  slug: string
  name: string
  name_zh: string | null
  theme: Theme
  description: string | null
  description_zh: string | null
  cover_url: string | null
  is_published: boolean
  sort_order: number
}

export interface Card {
  id: string
  deck_id: string
  arcana_id: string
  image_url: string | null
  character_ref: string | null
  notes_zh: string | null
}
