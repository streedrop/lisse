import { addPrivatePhotoUrls } from "../photo";

import { supabase } from '../supabase';

const sortCoachs = (data) => data
    .filter((row) => row.coach) // drops null coaches (deleted or hidden by RLS)
    .map((row) => (row.equipe ? { ...row.coach, equipe: row.equipe } : row.coach))
    .sort((a, b) => (a.prenom ?? '').localeCompare(b.prenom ?? '', 'fr'));

export async function getCoachs(saison) {
  let query = supabase.from('equipe_coach').select('coach(*), equipe!inner(id, nom, annee_saison)');

  if (saison) query = query.eq('equipe.annee_saison', saison);

  const { data, error } = await query;
  if (error) throw error;

  return await addPrivatePhotoUrls(sortCoachs(data), 'coach');
}

export async function getCoachsParEquipe(id) {
  const { data, error } = await supabase
    .from('equipe_coach')
    .select('coach(*)')
    .eq('id_equipe', id);
  if (error) throw error;

  return await addPrivatePhotoUrls(sortCoachs(data), 'coach');
}