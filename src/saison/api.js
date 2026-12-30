import { supabase } from '../supabase';

export async function getScoresParSaison(saison) {
    const { data, error } = await supabase
    .from('match')
    .select(`
        id_equipe1,
        id_equipe2,
        statut,
        tournoi!inner(annee_saison, numero),
        impro(point_equipe1, point_equipe2)
    `)
    .neq('tournoi.numero', 5)
    .eq('tournoi.annee_saison', saison)
    .eq('statut', 'termine');

    if (error) throw error;
    return data;
}
