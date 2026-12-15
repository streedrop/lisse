import { supabase } from "../supabase";

export async function getEcoles() {
  const { data, error } = await supabase.from('ecole').select('*').order('id');
  if (error) throw error;
  return data;
}

export async function getEcole(id) {
  const { data, error } = await supabase.from('ecole').select('*').eq('id', id).single();
  if (error) throw error;
  return data;
}
