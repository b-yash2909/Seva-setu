import { createClient } from '@supabase/supabase-js'

// For demo purposes, using mock credentials
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'demo-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database types
export interface User {
  id: string
  email: string
  created_at: string
}

export interface Admin {
  id: string
  user_id: string
  created_at: string
}

export interface Issue {
  id: string
  title: string
  description: string
  location_lat?: number
  location_lng?: number
  image_path?: string
  image_url?: string
  author_id: string
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  progress_report?: string
  created_at: string
  updated_at: string
}

export interface CreateIssueData {
  title: string
  description: string
  location?: {
    lat: number
    lng: number
  }
  imageFile?: File
}

export interface UpdateIssueData {
  status?: 'open' | 'in_progress' | 'resolved' | 'closed'
  progress_report?: string
}

export interface AuthResponse {
  user: any
  session: any
}

export interface PaginationParams {
  pageSize?: number
  offset?: number
}
