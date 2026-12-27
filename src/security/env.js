// The only file allowed to read import.meta.env.
// Vite only exposes variables prefixed with VITE_.
const env = import.meta.env;

function required(name) {
  const value = env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

// Anything except the exact string 'false' means true
const enabledUnlessFalse = (name) => env[name] !== 'false';

export const SUPABASE_URL = required('VITE_SUPABASE_URL');
export const SUPABASE_KEY = required('VITE_SUPABASE_KEY');

export const MFA_ENABLED = enabledUnlessFalse('VITE_MFA_ENABLED');
export const ONLY_CURRENT_SEASON = enabledUnlessFalse('VITE_ONLY_CURRENT_SEASON');