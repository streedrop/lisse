import { createClient } from '@supabase/supabase-js';

const client = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
);

let login;

export async function getSupabase() {
  login ??= client.auth.signInWithPassword({
    email: import.meta.env.VITE_DEV_EMAIL,
    password: import.meta.env.VITE_DEV_PASSWORD,
  });

  const { error } = await login;
  if (error) {
    login = undefined; // permet de réessayer
    console.log(error);
    //throw error;
  }

  return client;
}
