import { getMatchDashboardData, getPresencesForMatch, getRemplacements } from './api';
import { getStaff } from '../staff/api';
import { getInterpretesParEcole, getInterpretesParEquipe } from '../interprete/api';

// Retire les subs d'avant aux interprètes et ajoute les subs actuels selon l'ID de l'équipe.
export function withSubs(id_equipe, interpretes, remplacements) {
    const filteredSubs = remplacements
        .filter((r) => r.id_equipe === id_equipe)
        .map((r) => ({ ...r.interprete, is_sub: true }));

    return [...interpretes.filter((i) => !i.is_sub), ...filteredSubs];
}

const withPresences = (interpretes, presences) => interpretes.map((i) => ({ ...i, is_present: presences.has(i.id) }));

export async function addDashboardData(match) {
    const [match_dashboard_data, staff_potentiel, interpretes1, interpretes2, presences, remplacements, interpretes_ecole1, interpretes_ecole2] = await Promise.all([
        // Staff du match & étoiles
        getMatchDashboardData(match.id),
        // Staff possible pour le dropdown
        getStaff(match.saison),
        // Interprètes de chaque équipe pour présences & étoiles
        getInterpretesParEquipe(match.equipes[0].id),
        getInterpretesParEquipe(match.equipes[1].id),
        // Présences pour afficher le bon bouton
        getPresencesForMatch(match.id),
        // Remplaçants actuels du match pour les ajouter aux interprètes
        getRemplacements(match.id),
        // Tous les remplaçants possibles pour les ajouter au besoin.
        getInterpretesParEcole(match.equipes[0].id_ecole, match.saison),
        getInterpretesParEcole(match.equipes[1].id_ecole, match.saison),
    ]);

    // Les remplaçants potentiels contiennent tous les interprètes de l'école (getInterpretesParEcole). Retirer ceux qui sont dans les interprètes actuels.
    const remplacants_potentiels_1 = interpretes_ecole1.filter(r => !interpretes1.some(i => i.id === r.id));
    const remplacants_potentiels_2 = interpretes_ecole2.filter(r => !interpretes2.some(i => i.id === r.id));

    return {
        ...match,
        etoiles: match_dashboard_data.etoiles,
        staff: {...match_dashboard_data.staff, liste: staff_potentiel},
        equipes: [
            {
                ...match.equipes[0],
                interpretes: withPresences(withSubs(match.equipes[0].id, interpretes1, remplacements), presences),
                remplacants_potentiels: remplacants_potentiels_1,
            },
            {
                ...match.equipes[1],
                interpretes: withPresences(withSubs(match.equipes[1].id, interpretes2, remplacements), presences),
                remplacants_potentiels: remplacants_potentiels_2,
            }
        ]
    }
}
