import { supabase } from '../supabase'

const ADMIN_ROLE = 'ADMIN'
const STAFF_ROLE = 'STAFF'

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

export const isAdmin = () => role === ADMIN_ROLE

export const isStaff = () => role === STAFF_ROLE || isAdmin()
