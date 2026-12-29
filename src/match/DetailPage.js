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
import { getInterpretesParEquipe } from '../interprete/api';

export async function pageMatch({ id }) {
    const container = document.createElement('div'); // only the container gets redrawn on changes
    const canEdit = isStaff();

    let match, impros;
    let staff = null;
    let interpretes_equipe1 = null;
    let interpretes_equipe2 = null;
    let presences = null;

    // Draws from the variables above
    const draw = () => {
        const { equipe1, equipe2, statut, etoiles } = match;
        const score = resolveScore(impros);

        render(html`
            <h1>
                ${statut === 'en_cours' ? html`<span class="badge text-bg-danger">En cours</span>` : ''}
                ${equipe1.nom} vs ${equipe2.nom}
            </h1>

            <h2>${score.s1} : ${score.s2}</h2>
            ${resultat(statut, score, equipe1, equipe2)}

            ${canEdit ? 
                matchDashboard(match, interpretes_equipe1, interpretes_equipe2, {
                    staff, etoiles, presences,
                    onChange: reloadMatch,
                    onPresenceChange: updatePresence,
                })
            : ''}

            ${improsList(impros, equipe1.nom, equipe2.nom, reloadImpros)}

            ${canEdit && statut === 'en_cours' ?
                improForm(equipe1.nom, equipe2.nom, id, impros.length + 1, reloadImpros)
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

    // Modifier les présences: redraw sans nouvel appel à l'API
    const updatePresence = (id_interprete, is_present) => {
        if (is_present) presences.delete(id_interprete);
        else presences.add(id_interprete);
        draw();
    };

    // Premier load
    [match, impros] = await Promise.all([getMatch(id), getImprosParMatch(id)]);

    // Si on peut éditer, on fetch aussi ces informations
    if (canEdit) {
        let remplacements = null;

        [staff, interpretes_equipe1, interpretes_equipe2, presences, remplacements] = await Promise.all([
            getStaff(match.tournoi.annee_saison),
            getInterpretesParEquipe(match.id_equipe1),
            getInterpretesParEquipe(match.id_equipe2),
            getPresencesForMatch(id),
            getRemplacements(id)
        ]);

        const filteredSubs = (id_equipe) => remplacements
            .filter((r) => r.id_equipe === id_equipe)
            .map((r) => ({ ...r.interprete, is_sub: true }));

        interpretes_equipe1 = [...interpretes_equipe1, ...filteredSubs(match.id_equipe1)];
        interpretes_equipe2 = [...interpretes_equipe2, ...filteredSubs(match.id_equipe2)];
    }

    // Premier draw du container
    draw();

    return html`
        ${breadcrumb(['Matchs'], `${match.equipe1.nom} vs ${match.equipe2.nom} `)}

        ${container}
    `;
}
