import { supabase } from '../supabase'

const ADMIN_ROLE = 'ADMIN'
const STAFF_ROLE = 'STAFF'

const FORCE_REG_USER = false

let role = null
let roleLoadedFor = null // User ID qui correspond rôle loadé

export async function ensureRole(session) {
  if (roleLoadedFor === session.user.id) return // Pas besoin de reload le rôle: on l'a déjà

  const { data, error } = await supabase
    .from('user_roles')
    .select('role_string')
    .eq('user_id', session.user.id)
    .maybeSingle()

  role = error ? null : (data?.role_string ?? null)
  roleLoadedFor = session.user.id
}

export function clearRole() {
  role = null
  roleLoadedFor = null
}

export function isAdmin() {
  if (!FORCE_REG_USER)
    return role === ADMIN_ROLE

  return false;
} 

export function isStaff() {
  if (!FORCE_REG_USER)
    return role === STAFF_ROLE || isAdmin()

  return false;
} 
