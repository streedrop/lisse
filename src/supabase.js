import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
);

export function publicPhotoUrl(chemin) {
  return supabase.storage.from('public_photos').getPublicUrl(chemin).data.publicUrl;
}
