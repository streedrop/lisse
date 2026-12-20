import { supabase } from '../supabase';

export async function getStaff() {
  let query = supabase.from('staff').select('*').order('prenom');

  const { data, error } = await query;
  if (error) throw error;
  return data;
}
