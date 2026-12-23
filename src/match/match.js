import { html, render } from 'lit-html';

import { breadcrumb } from '../components/breadcrumb';

import { staffOnly } from '../components/roleOnly';

import { getMatch } from './api';
import { resolveScore, resultat } from './score';
import { matchDashboard } from './matchDashboard';

import { getImprosParMatch } from '../impro/api';
import { improsList } from '../impro/improsList';
import { improForm } from '../impro/improForm';
import { getStaff } from '../staff/api';
import { getInterpretesParEquipe } from '../interprete/api';

export async function pageMatch(id) {
    const improDataContainer = document.createElement('div'); // only this part gets redrawn

    let staff = null; // chargé une seule fois, après le premier getMatch car besoin de l'année du tournoi

    // chargs une seule fois, après le premier getMatch car besoin des IDs des équipes
    let interpretes_equipe1 = null
    let interpretes_equipe2 = null

    const refreshableImprosData = (match, impros) => {
        const { equipe1, equipe2, statut, etoiles } = match;
        const score = resolveScore(impros);

        return html`
            <h1>
                ${statut === 'en_cours' ? html`<span class="badge text-bg-danger">En cours</span>` : ''}
                ${equipe1.nom} vs ${equipe2.nom} 
            </h1>

            <h2>${score.s1} : ${score.s2}</h2>
            ${resultat(statut, score, equipe1, equipe2)}

            ${staffOnly(matchDashboard(match, interpretes_equipe1, interpretes_equipe2, { staff, etoiles, onChange: refresh }))}

            ${improsList(impros, equipe1.nom, equipe2.nom, id, refresh)}

            ${statut === 'en_cours' ? staffOnly(improForm(equipe1.nom, equipe2.nom, id, impros.length + 1, refresh)) : ''}
        `;
    };

    const refresh = async () => {
        const [match, impros] = await Promise.all([getMatch(id), getImprosParMatch(id)]);
        if (staff === null) staff = await getStaff(match.tournoi.annee_saison);
        if (interpretes_equipe1 === null) interpretes_equipe1 = await getInterpretesParEquipe(match.id_equipe1);
        if (interpretes_equipe2 === null) interpretes_equipe2 = await getInterpretesParEquipe(match.id_equipe2);
        render(refreshableImprosData(match, impros), improDataContainer);
        return match;
    };

    const { equipe1, equipe2 } = await refresh();

    return html`
        ${breadcrumb(['Matchs'], `${equipe1.nom} vs ${equipe2.nom} `)}

        ${improDataContainer}
    `;
}
