import { supabase } from '../supabase';

export async function getImprosParMatch(id) {
  const { data, error } = await supabase.from('impro').select('*').eq('id_match', id).order('numero');
  if (error) throw error;
  return data;
}

export async function createImpro(impro) {
  const { data, error } = await supabase.from('impro').insert(impro).select().single();
  if (error) throw error;
  return data;
}

export async function deleteImpro(id) {
  const { error } = await supabase.from('impro').delete().eq('id', id);
  if (error) throw error;
}
