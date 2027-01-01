import { html, render } from 'lit-html';

import { breadcrumb } from '../components/breadcrumb';
import { isStaff } from '../security/role';

import { getMatch, getRemplacements } from './api';
import { resolveScore, resultat } from './components/ScoreLine';
import { matchDashboard } from './dashboard/Dashboard';

import { getImprosParMatch } from '../impro/api';
import { improsList } from '../impro/List';
import { improForm } from '../impro/Form';

import { matchHeader } from './components/Header'
import { penaliteForm } from '../impro/components/PenaliteModal';
import { addDashboardData, withSubs } from './dataHandler';

export async function pageMatch({ id }) {
    // Partie de la page qui doit se mettre à jour en direct (feuille de match & impros)
    const container = document.createElement('div');
    container.style.display = 'contents';

    // Vérification du rôle une seule fois
    const canEdit = isStaff();

    let match;

    // Draws from the variables above
    const draw = () => {
        const { equipes, statut, localisation, impros } = match;
        const score = resolveScore(impros, {id1: equipes[0].id, id2: equipes[1].id});

        render(html`
            ${matchHeader(
                equipes,
                localisation, 
                statut, score, impros.length
            )}
            
            ${resultat(equipes, statut, score)}

            ${canEdit ? 
                matchDashboard(match,
                    {
                        onMatchChange: reloadMatch,
                        onDashboardChange: reloadDashboard,
                        onPresenceChange: updatePresence,
                        onSubChange: reloadSubs
                    }
                )  
            : ''}

            ${(canEdit && statut === 'en_cours') || impros.length ? 
                improsList(statut, impros, equipes[0].nom, equipes[1].nom, reloadImpros)
            : ''}

            ${canEdit && statut === 'en_cours' ? html`
                ${improForm(equipes[0].nom, equipes[1].nom, id, impros.length + 1, reloadImpros)}
                ${penaliteForm(equipes, reloadImpros)}
            `
            : ''}
        `, container);
    };

    // Statut, étoiles, qui arbitre, qui est aux stats: changements à la ligne de la table "match"
    const reloadMatch = async () => {
        match = await getMatch(id);
        if (canEdit) match = await addDashboardData(match);
        draw();
    };

    const reloadDashboard = async () => {
        if (canEdit) match = await addDashboardData(match);
        draw();
    }

    // Ajouter ou supprimer une impro: changements à la ligne de la table "impro"
    const reloadImpros = async () => {
        match.impros = await getImprosParMatch(id);
        draw();
    };

    // Ajouter ou supprimer un sub: On re-fetch seulement les remplacements dans l'API et on update la liste d'interprètes
    const reloadSubs = async (teamSlot, new_potential) => {
        const remplacements = await getRemplacements(id);

        const equipe = match.equipes[teamSlot];
        if (equipe === null) throw new Error("Équipe invalide");

        // Mettre à jour les interprètes de l'équipe
        equipe.interpretes = withSubs(equipe.id, equipe.interpretes, remplacements);

        // Retirer des remplacements potentiels les remplaçants qui sont maintenant des interprètes
        equipe.remplacants_potentiels = equipe.remplacants_potentiels.filter(
            rp => !remplacements.some(r => r.interprete.id === rp.id)
        );

        // Réajouter le sub supprimé aux remplaçants potentiels
        if (new_potential) {
            equipe.remplacants_potentiels.push(new_potential);
            equipe.remplacants_potentiels.sort((a, b) => a.prenom.localeCompare(b.prenom, 'fr'));
        }

        draw();
    };

    // Modifier les présences: redraw sans nouvel appel à l'API
    const updatePresence = (id_interprete, is_present) => {
        const interprete = match.equipes
            .flatMap((e) => e.interpretes)
            .find((i) => i.id === id_interprete);

        if(!interprete) return;

        interprete.is_present = !is_present;
        draw();
    };

    // Premier load
    match = await getMatch(id);

    // Si on peut éditer, on fetch aussi les informations pour le Dashboard
    if (canEdit) {
        match = await addDashboardData(match);
    }

    // Premier draw du container
    draw();

    return html`
        ${breadcrumb(['Matchs'], `${match.equipes[0].nom} vs ${match.equipes[1].nom} `)}

        ${container}
    `;
}
