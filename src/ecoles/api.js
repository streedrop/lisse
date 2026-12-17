import { getSupabase } from "../supabase";

const supabase = await getSupabase();

export async function getEcoles() {
  const { data, error } = await supabase.from('ecole').select('*').order('nom');
  if (error) throw error;
  return data;
}

export async function getEcole(id) {
  const { data, error } = await supabase.from('ecole').select('*').eq('id', id).single();
  if (error) throw error;
  return data;
}
