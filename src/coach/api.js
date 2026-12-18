import { privateUrl, addPrivatePhotoUrls } from "../photo";

import { supabase } from '../supabase';

export async function getCoachs(saison) {
  let query = supabase.from('coach').select('*, equipe!inner(nom, annee_saison)').order('prenom');

  if (saison) query = query.eq('equipe.annee_saison', saison);

  const { data, error } = await query;
  if (error) throw error;
  return await addPrivatePhotoUrls(data, 'coach');
}

export async function getCoach(id) {
  const { data, error } = await supabase.from('coach').select('*, equipe(nom)').eq('id', id).single();
  if (error) throw error;
  data.photoUrl = await privateUrl(`coach/${id}.jpg`);
  return data;
}

export async function getCoachsParEquipe(id) {
  const { data, error } = await supabase.from('coach').select('*, equipe(nom)').eq('id_equipe', id).order('prenom');
  if (error) throw error;
  return await addPrivatePhotoUrls(data, 'coach');
}