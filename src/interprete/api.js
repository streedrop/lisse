import { supabase } from '../supabase';

export async function getInterpretes(saison) {
  let query = supabase.from('interprete').select('*, equipe!inner(nom, annee_saison)').order('prenom');
  
  if (saison) query = query.eq('equipe.annee_saison', saison);

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getInterpretesParEquipe(id) {
  const { data, error } = await supabase.from('interprete').select('*, equipe(nom)').eq('id_equipe', id).order('secondaire', { ascending: false });
  if (error) throw error;
  return data;
}
