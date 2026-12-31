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
    id, statut,
    plateau, heure_debut, 
    equipe1:equipe!id_equipe1(id, nom, id_ecole, photo),
    equipe2:equipe!id_equipe2(id, nom, id_ecole, photo),
    tournoi(annee_saison, date),
    impros:impro(*, penalite(*, interprete(prenom, nom, numero, equipe(id, nom)), equipe(nom)))
  `)
  .eq('id', id)
  .single();

  if (error) throw error;

  const { equipe1, equipe2, plateau, heure_debut, tournoi, ...match } = data;

  return { ...match, saison: tournoi.annee_saison, localisation: { plateau, heure_debut, date: tournoi.date }, equipes: [equipe1, equipe2] };
}

export async function getMatchDashboardData(id) {
  const { data, error } = await supabase
    .from('match')
    .select(`
      id_stats, id_arbitre,
      id_etoile1, id_etoile2, id_etoile_arbitre
    `)
    .eq('id', id)
    .single();

    if (error) throw error;

    const { id_etoile1, id_etoile2, id_etoile_arbitre, id_arbitre, id_stats } = data;

    return { staff: {arbitre: id_arbitre, stats: id_stats}, etoiles: {equipe1: id_etoile1, equipe2: id_etoile2, arbitre: id_etoile_arbitre} };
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

export async function createMatch(match) {
  const { data, error } = await supabase.from('match').insert(match).select().single();
  if (error) throw error;
  return data;
}

export async function deleteMatch(id) {
  const { error } = await supabase.from('match').delete().eq('id', id);
  if (error) throw error;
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

// Colonnes en BD pour savoir quoi mettre à jour
const COLONNES_ETOILE = {
  0: 'id_etoile1',
  1: 'id_etoile2',
  'arbitre': 'id_etoile_arbitre',
};

// etoile: 0 || 1 || 'arbitre'
export async function updateEtoileMatch(id, id_interprete, etoile) {
  const colonne = COLONNES_ETOILE[etoile];
  if (!colonne) throw new Error(`Étoile inconnue : ${etoile}`);

  const { data, error } = await supabase
  .from('match')
  .update({[colonne]: id_interprete})
  .eq('id', id)
  .select(`id, ${colonne}`);

  if (error) throw error;
  if (data.length === 0) throw new Error('Mise à jour refusée ou match introuvable');
  return data[0];
}

export async function removeEtoileMatch(id, etoile) {
  const colonne = COLONNES_ETOILE[etoile];
  if (!colonne) throw new Error(`Étoile inconnue : ${etoile}`);

  const { data, error } = await supabase
  .from('match')
  .update({[colonne]: null})
  .eq('id', id)
  .select(`id, ${colonne}`);

  if (error) throw error;
  if (data.length === 0) throw new Error('Mise à jour refusée ou match introuvable');
  return data[0];
}

export async function getPresencesForMatch(id) {
  const { data, error } = await supabase
    .from('presence')
    .select('id_interprete')
    .eq('id_match', id);

  if (error) throw error;

  return new Set(data.map((p) => p.id_interprete));
}

export async function setPresent(id_match, id_interprete) {
  const { data, error } = await supabase
    .from('presence')
    .insert({ id_match, id_interprete })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function setAbsent(id_match, id_interprete) {
  const { data, error } = await supabase
    .from('presence')
    .delete()
    .eq('id_match', id_match)
    .eq('id_interprete', id_interprete)
    .select();

  if (error) throw error;
  if (data.length === 0) throw new Error('Suppression refusée ou présence introuvable');
  return data[0];
}

export async function getRemplacements(id) {
  const { data, error } = await supabase
    .from('remplacement')
    .select('id_equipe, interprete:interprete!id_interprete(*)')
    .eq('id_match', id);

  if (error) throw error;

  return data;
}

export async function addRemplacement(id_match, id_interprete, id_equipe) {
  const { data, error } = await supabase
    .from('remplacement')
    .insert({ id_match, id_interprete, id_equipe })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function removeRemplacement(id_match, id_interprete) {
  const { data, error } = await supabase
    .from('remplacement')
    .delete()
    .eq('id_match', id_match)
    .eq('id_interprete', id_interprete)
    .select('interprete(id, prenom, nom)')
    .single();

  if (error) throw error;
  return data;
}