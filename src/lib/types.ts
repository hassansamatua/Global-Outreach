export interface Missionary {
  id: string
  name: string
  bio: string
  photo_url: string
  country: string
  ministry_focus: string
  prayer_requests: string[]
  support_goal: number
  current_support: number
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  title: string
  description: string
  image_url: string
  country: string
  category: string
  funding_goal: number
  current_funding: number
  missionary_id?: string
  created_at: string
  updated_at: string
}

export interface BlogPost {
  id: string
  title: string
  content: string
  excerpt: string
  author: string
  image_url?: string
  published: boolean
  created_at: string
  updated_at: string
}

export interface HomePage {
  id: string
  hero_title: string
  hero_subtitle: string
  hero_image_url: string
  stats_missionaries: number
  stats_teams: number
  stats_countries: number
  about_text: string
  created_at: string
  updated_at: string
}
