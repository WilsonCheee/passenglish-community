import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// 只在有配置时创建客户端
export const supabase: SupabaseClient = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null as unknown as SupabaseClient

// 数据库类型定义
export interface VideoCard {
  id: string
  user_id: string
  title: string
  description: string
  video_url: string
  thumbnail_url: string
  duration: number
  views: number
  likes: number
  created_at: string
  updated_at: string
}

export interface User {
  id: string
  email: string
  username: string
  avatar_url: string
  bio: string
  created_at: string
}
