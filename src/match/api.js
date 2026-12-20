import { supabase } from '../supabase';

export async function getMatchs(saison) {
  let query = supabase
  .from('match')
  .select(`
    *,
    tournoi!inner(annee_saison),
    equipe1:equipe!id_equipe1(nom),
    equipe2:equipe!id_equipe2(nom)
  `)
  .order('heure_debut');
  
  if (saison) query = query.eq('tournoi.annee_saison', saison);

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getMatch(id) {
  const { data, error } = await supabase
  .from('match')
  .select(`
    *,
    equipe1:equipe!id_equipe1(nom),
    equipe2:equipe!id_equipe2(nom),
    tournoi(annee_saison)
  `)
  .eq('id', id)
  .single();
  if (error) throw error;
  return data;
}

export async function getMatchsParTournoi(id) {
  const { data, error } = await supabase
  .from('match')  
  .select(`
    *,
    equipe1:equipe!id_equipe1(nom),
    equipe2:equipe!id_equipe2(nom)
  `)
  .eq('id_tournoi', id)
  .order('heure_debut');
  if (error) throw error;
  return data;
}

export async function updateStatutMatch(id, statut) {
  const { data, error } = await supabase
    .from('match')
    .update({ statut })
    .eq('id', id)
    .select('id, statut');

  if (error) throw error;
  if (data.length === 0) throw new Error('Mise à jour refusée ou match introuvable');
  return data[0];
}

export async function updateStatsStaffMatch(id, id_stats) {
  const { data, error } = await supabase
    .from('match')
    .update({ id_stats })
    .eq('id', id)
    .select('id, id_stats');

  if (error) throw error;
  if (data.length === 0) throw new Error('Mise à jour refusée ou match introuvable');
  return data[0];
}

export async function updateArbitreMatch(id, id_arbitre) {
  const { data, error } = await supabase
    .from('match')
    .update({ id_arbitre })
    .eq('id', id)
    .select('id, id_arbitre');

  if (error) throw error;
  if (data.length === 0) throw new Error('Mise à jour refusée ou match introuvable');
  return data[0];
}

export async function createMatch(match) {
  const { data, error } = await supabase.from('match').insert(match).select().single();
  if (error) throw error;
  return data;
}
