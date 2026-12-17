import { getSupabase } from "../supabase";

const supabase = await getSupabase();

export async function getInterpretes() {
  const { data, error } = await supabase.from('interprete').select('*, equipe(nom)').order('prenom');
  if (error) throw error;
  return data;
}

export async function getInterpretesParEquipe(id) {
  const { data, error } = await supabase.from('interprete').select('*, equipe(nom)').eq('id_equipe', id).order('prenom');
  if (error) throw error;
  return data;
}
