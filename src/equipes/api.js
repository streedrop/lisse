import { getSupabase } from "../supabase";

const supabase = await getSupabase();

export async function getEquipes() {
  const { data, error } = await supabase.from('equipe').select('*, ecole(nom)').order('nom', { nullsFirst: false });
  if (error) throw error;
  return data;
}

export async function getEquipe(id) {
  const { data, error } = await supabase.from('equipe').select('*').eq('id', id).single();
  if (error) throw error;
  return data;
}

export async function getEquipesParEcole(id) {
  const { data, error } = await supabase.from('equipe').select('*, ecole(nom)').eq('id_ecole', id).order('nom');
  if (error) throw error;
  return data;
}
