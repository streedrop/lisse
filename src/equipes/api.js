import { supabase } from '../supabase';

export async function getEquipes(saison) {
  let query = supabase
    .from('equipe')
    .select('*, ecole(nom)')
    .order('is_juv', { ascending: false })
    .order('nom');

  if (saison) query = query.eq('annee_saison', saison);
  
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getEquipe(id) {
  const { data, error } = await supabase.from('equipe').select('*').eq('id', id).single();
  if (error) throw error;
  return data;
}

export async function getEquipesParEcole(id, saison) {
  let query = supabase
    .from('equipe')
    .select('*, ecole(nom)')
    .eq('id_ecole', id)
    .order('is_juv', { ascending: false })
    .order('nom');

  if (saison) query = query.eq('annee_saison', saison);

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getEquipesParSaison(annee) {
  const { data, error } = await supabase.from('equipe').select('*, ecole(nom)').eq('annee_saison', annee).order('is_juv', { ascending: false }).order('nom');
  if (error) throw error;
  return data;
}
