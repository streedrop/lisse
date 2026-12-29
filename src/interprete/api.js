import { supabase } from '../supabase';

export async function getInterpretes(saison) {
  let query = supabase.from('interprete').select('*, equipe!id_equipe!inner(nom, annee_saison)').order('prenom');
  
  if (saison) query = query.eq('equipe.annee_saison', saison);

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getInterpretesParEquipe(id) {
  const { data, error } = await supabase.from('interprete').select('*, equipe!id_equipe(nom)').eq('id_equipe', id).order('secondaire', { ascending: false });
  if (error) throw error;
  return data;
}

// Utilisée pour avoir les remplaçants potentiels pour un match
export async function getInterpretesParEcole(id, saison) {
  let query = supabase
  .from('interprete')
  .select('id, prenom, nom, equipe!id_equipe!inner(id_ecole, annee_saison)')
  .eq('equipe.id_ecole', id)
  .order('prenom');
  
  if (saison) query = query.eq('equipe.annee_saison', saison);

  const { data, error } = await query;
  if (error) throw error;
  return data;
}
