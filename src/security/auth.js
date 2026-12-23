import { supabase } from '../supabase'
import { getRequiredMfaStep } from './mfa'
import { ensureRole, clearRole } from './role'

const MFA_ENABLED = import.meta.env.VITE_MFA_ENABLED !== 'false'

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Decides which screen to show right now
export async function getCurrentState() {
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) { 
    clearRole(); 
    return 'connexion' 
  }

  if (MFA_ENABLED) {
    const step = await getRequiredMfaStep()
    if (step === 'enroll') return 'mfa-enroll'
    if (step === 'verify') return 'mfa-verify'
  }

  await ensureRole(session)
  return 'done'
}

// Calls back whenever the user logs in, logs out, or the session refreshes
export function onAuthChange(callback) {
  const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
      setTimeout(callback, 0);
    }
  });
  return () => subscription.unsubscribe();
}
