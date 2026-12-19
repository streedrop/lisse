import { supabase } from '../supabase';

export async function getImprosParMatch(id) {
  const { data, error } = await supabase.from('impro').select('*').eq('id_match', id).order('numero');
  if (error) throw error;
  return data;
}
