import { privateUrl, addPrivatePhotoUrls } from "../photo";
import { getSupabase } from "../supabase";

const supabase = await getSupabase();

export async function getCoachs() {
  const { data, error } = await supabase.from('coach').select('*, equipe(nom)').order('prenom');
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