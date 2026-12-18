import { supabase } from '../supabase';

export async function getTournois(saison) {
  let query = supabase.from('tournoi').select('*, ecole_hote(nom)').order('date');
  
  if (saison) query = query.eq('annee_saison', saison);

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getTournoi(id) {
  const { data, error } = await supabase.from('tournoi').select('*, ecole_hote(nom)').eq('id', id).single();
  if (error) throw error;
  return data;
}
