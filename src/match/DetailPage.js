import { html, render } from 'lit-html';

import { breadcrumb } from '../components/breadcrumb';
import { isStaff } from '../security/role';

import { getMatch, getPresencesForMatch, getRemplacements } from './api';
import { resolveScore, resultat } from './components/ScoreLine';
import { matchDashboard } from './Dashboard';

import { getImprosParMatch } from '../impro/api';
import { improsList } from '../impro/List';
import { improForm } from '../impro/Form';
import { getStaff } from '../staff/api';
import { getInterpretesParEcole, getInterpretesParEquipe } from '../interprete/api';

import { publicUrl } from '../photo';
import { getHourInt, formatTime, formatDate } from '../helpers/date';
import { penaliteForm } from '../impro/components/PenaliteModal';

// Retire les subs d'avant aux interprètes et ajoute les subs actuels selon l'ID de l'équipe.
function withSubs(id_equipe, interpretes, remplacements) {

    const withoutSubs = interpretes.filter((i) => !i.is_sub)

    const filteredSubs = remplacements
    .filter((r) => r.id_equipe === id_equipe)
    .map((r) => ({ ...r.interprete, is_sub: true }));

    return [...withoutSubs, ...filteredSubs];
}

export async function pageMatch({ id }) {
    const container = document.createElement('div'); // only the container gets redrawn on changes

    container.style.display = 'contents';

    const canEdit = isStaff();

    let match, impros;
    let staff = null;
    let interpretes1 = null;
    let interpretes2 = null;
    let presences = null;
    let remplacants_potentiels_1 = null;
    let remplacants_potentiels_2 = null;

    // Draws from the variables above
    const draw = () => {
        const { equipe1, equipe2, statut, heure_debut, plateau, etoiles } = match;
        const { date } = match.tournoi;
        const score = resolveScore(impros, {id1: equipe1.id, id2: equipe2.id});

        render(html`
            <div class="card">
                <div class="card-body row align-items-center p-0">
                    <div class="col-2 d-flex flex-column gap-3">
                        <img src="${publicUrl('equipe', equipe1.photo)}" class="card-img" alt="${equipe1.nom}" 
                            style="height: 175px; object-fit: cover; object-position: middle;">
                    </div>

                    <h4 class="col-2 card-title">${equipe1.nom}</h4>
                    <h1 class="col-1 text-center">${statut !== 'planifie' ? score.s1 : ''}</h1>
                    <div class="col-2 d-flex flex-column gap-3 align-items-center">
                        ${statut === 'planifie' ? html`
                            <span class="badge text-bg-warning">Planifié</span>
                            <span class="badge text-bg-secondary">${formatTime(getHourInt(heure_debut))}, Plateau ${plateau}</span>
                            <span>${formatDate(date)}</span>
                        ` : ''}
                        ${statut === 'en_cours' ? html`
                            <span class="badge text-bg-danger">En cours</span>
                            <span>${impros.length} impros jouées</span>
                        ` : ''}
                        ${statut === 'termine' ? html`<span class="badge text-bg-success">Final</span>` : ''}
                    </div>
                    <h1 class="col-1 text-center">${statut !== 'planifie' ? score.s2 : ''}</h1>
                    <h4 class="col-2 card-title text-end">${equipe2.nom}</h4>
                    <div class="col-2">
                        <img src="${publicUrl('equipe', equipe2.photo)}" class="card-img" alt="${equipe2.nom}" 
                            style="height: 175px; object-fit: cover; object-position: middle;">
                    </div>
                    
                </div>
            </div>
            
            ${resultat(statut, score, equipe1, equipe2)}

            ${canEdit ? 
                matchDashboard(match, 
                    { interpretes1, interpretes2 },
                    { remplacants_potentiels_1, remplacants_potentiels_2 },
                    staff, etoiles, presences, 
                    {
                        onMatchChange: reloadMatch,
                        onPresenceChange: updatePresence,
                        onSubChange: reloadSubs
                    }
                )
            : ''}

            ${(canEdit && statut === 'en_cours') || impros.length ? 
                improsList(impros, equipe1.nom, equipe2.nom, reloadImpros)
            : ''}

            ${canEdit && statut === 'en_cours' ? html`
                ${improForm(equipe1.nom, equipe2.nom, id, impros.length + 1, reloadImpros)}
                ${penaliteForm({equipe1, equipe2}, {interpretes1, interpretes2}, reloadImpros)}
            `
            : ''}
        `, container);
    };

    // Statut, étoiles, qui arbitre, qui est aux stats: changements à la ligne de la table "match"
    const reloadMatch = async () => {
        match = await getMatch(id);
        draw();
    };

    // Ajouter ou supprimer une impro: changements à la ligne de la table "impro"
    const reloadImpros = async () => {
        impros = await getImprosParMatch(id);
        draw();
    };

    // Ajouter ou supprimer un sub: On re-fetch seulement les remplacements dans l'API et on update la liste d'interprètes
    const reloadSubs = async (teamSlot, new_potential) => {
        const remplacements = await getRemplacements(id);

        // Error guard
        const equipe = teamSlot === 1 ? 1 : teamSlot === 2 ? 2 : null;
        if (equipe === null) throw new Error("Équipe invalide");

        // Variable selector
        const id_equipe = equipe === 1 ? match.id_equipe1 : match.id_equipe2;
        const interpretes = equipe === 1 ? interpretes1 : interpretes2;
        let potentiels = equipe === 1 ? remplacants_potentiels_1 : remplacants_potentiels_2;

        // Mettre à jour les interprètes
        const nouveaux_interpretes = withSubs(id_equipe, interpretes, remplacements);

        // Retirer les remplaçants qui sont maintenant des interprètes
        potentiels = potentiels.filter(
            rp => !remplacements.some(r => r.interprete.id === rp.id)
        );

        // Réajouter le sub supprimé aux remplaçants potentiels
        if (new_potential) {
            potentiels.push(new_potential);
            potentiels.sort((a, b) => a.prenom.localeCompare(b.prenom, 'fr'));
        }

        // Réassigner les variables de la bonne équipe
        if (equipe === 1) {
            interpretes1 = nouveaux_interpretes;
            remplacants_potentiels_1 = potentiels;
        } else {
            interpretes2 = nouveaux_interpretes;
            remplacants_potentiels_2 = potentiels;
        }

        draw();
    };

    // Modifier les présences: redraw sans nouvel appel à l'API
    const updatePresence = (id_interprete, is_present) => {
        if (is_present) presences.delete(id_interprete);
        else presences.add(id_interprete);
        draw();
    };

    // Premier load
    [match, impros] = await Promise.all([getMatch(id), getImprosParMatch(id)]);

    // Si on peut éditer, on fetch aussi les informations pour le Dashboard
    if (canEdit) {
        let remplacements;

        [staff, interpretes1, interpretes2, presences, remplacements, remplacants_potentiels_1, remplacants_potentiels_2] = await Promise.all([
            getStaff(match.tournoi.annee_saison),
            getInterpretesParEquipe(match.id_equipe1),
            getInterpretesParEquipe(match.id_equipe2),
            getPresencesForMatch(id),
            getRemplacements(id),
            getInterpretesParEcole(match.equipe1.id_ecole, match.tournoi.annee_saison),
            getInterpretesParEcole(match.equipe2.id_ecole, match.tournoi.annee_saison),
        ]);

        // Ajouter les subs actuels aux équipes
        interpretes1 = withSubs(match.id_equipe1, interpretes1, remplacements);
        interpretes2 = withSubs(match.id_equipe2, interpretes2, remplacements);

        // Les remplaçants potentiels contiennent tous les interprètes de l'école (getInterpretesParEcole). Retirer ceux qui sont dans les interprètes actuels.
        remplacants_potentiels_1 = remplacants_potentiels_1.filter(r => !interpretes1.some(i => i.id === r.id));
        remplacants_potentiels_2 = remplacants_potentiels_2.filter(r => !interpretes2.some(i => i.id === r.id));
    }

    // Premier draw du container
    draw();

    return html`
        ${breadcrumb(['Matchs'], `${match.equipe1.nom} vs ${match.equipe2.nom} `)}

        ${container}
    `;
}
