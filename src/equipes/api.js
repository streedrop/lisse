import { supabase } from "../supabase";

export async function getEquipes() {
  const { data, error } = await supabase.from('equipe').select('*, ecole(nom)').order('id');
  if (error) throw error;
  return data;
}

export async function getEquipesParEcole(id) {
  const { data, error } = await supabase.from('equipe').select('*, ecole(nom)').eq('id_ecole', id).order('id');
  if (error) throw error;
  return data;
}
