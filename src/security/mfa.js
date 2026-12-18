import { supabase } from '../supabase'

export async function getRequiredMfaStep() {
  const { data, error } =
    await supabase.auth.mfa.getAuthenticatorAssuranceLevel()
  if (error) throw error

  const { currentLevel, nextLevel } = data

  if (nextLevel === 'aal1') return 'enroll'  // no factor yet: user must create one
  if (currentLevel === 'aal1' && nextLevel === 'aal2') return 'verify' // factor exists: ask for the code
  return 'done' // already aal2
}

let pendingEnrollment = null

export function getEnrollment() {
  pendingEnrollment ??= startEnrollment()
  return pendingEnrollment
}

export function clearEnrollment() {
  pendingEnrollment = null
}

export async function startEnrollment() {
  const { data, error } = await supabase.auth.mfa.enroll({
    factorType: 'totp',
    friendlyName: `Authenticator ${Date.now()}`,
  })
  if (error) throw error

  return {
    factorId: data.id,
    qrCode: data.totp.qr_code, // src link for the QR code
    secret: data.totp.secret,  // secret code in case scanning fails
  }
}

export async function confirmEnrollment(factorId, code) {
  const { error } = await supabase.auth.mfa.challengeAndVerify({
    factorId,
    code,
  })
  if (error) throw error
}

export async function verifyCode(code) {
  const { data: factors, error: factorsError } =
    await supabase.auth.mfa.listFactors()
  if (factorsError) throw factorsError

  const factor = factors.totp[0] // verified TOTP factors only
  if (!factor) throw new Error('No factor enrolled')

  const { error } = await supabase.auth.mfa.challengeAndVerify({
    factorId: factor.id,
    code,
  })
  if (error) throw error
  // The session is now aal2
}

export async function removeUnverifiedFactors() {
  const { data, error } = await supabase.auth.mfa.listFactors()
  if (error) throw error

  const unverified = (data.all ?? []).filter((f) => f.status === 'unverified')
  await Promise.allSettled(
    unverified.map((f) => supabase.auth.mfa.unenroll({ factorId: f.id }))
  )
}
