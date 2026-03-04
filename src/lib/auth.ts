import { supabase } from './supabase'

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  
  return { data, error }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export async function isAdmin(user: any) {
  if (!user) return false
  
  // Check if user email is in the admin list or has admin role
  const adminEmails = process.env.NEXT_PUBLIC_ADMIN_EMAILS?.split(',') || []
  return adminEmails.includes(user.email || '') || user.user_metadata?.role === 'admin'
}

export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user || !(await isAdmin(user))) {
    throw new Error('Admin access required')
  }
  return user
}
