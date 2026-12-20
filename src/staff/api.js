import { supabase } from '../supabase';

export async function getStaff(saison) {
  let query = supabase.from('staff_saison').select('annee_saison, staff(*), photo');

  if (saison) query = query.eq('annee_saison', saison);

  const { data, error } = await query;
  if (error) throw error;

  const staff = data
    .map(({ annee_saison, staff, photo }) => ({ ...staff, annee_saison, photo }))
    .sort((a, b) =>
      b.annee_saison - a.annee_saison || a.prenom.localeCompare(b.prenom));

  return staff;
}
