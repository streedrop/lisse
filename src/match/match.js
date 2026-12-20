import { html, render } from 'lit-html';

import { lienMain } from '../main/main';
import { staffOnly } from '../components/staffOnly';

import { getMatch } from './api';
import { resolveScore, resultat } from './score';
import { matchDashboard } from './matchDashboard';

import { getImprosParMatch } from '../impro/api';
import { improsList } from '../impro/improsList';
import { improForm } from '../impro/improForm';
import { getStaff } from '../staff/api';

export async function pageMatch(id) {
    const improDataContainer = document.createElement('div'); // only this part gets redrawn

    let staff = null; // chargé une seule fois, après le premier getMatch

    const refreshableImprosData = (match, impros) => {
        const { equipe1, equipe2, statut } = match;
        const score = resolveScore(impros);

        return html`
            <h1>
                ${statut === 'en_cours' ? html`<span class="badge text-bg-danger">En cours</span>` : ''}
                ${equipe1.nom} vs ${equipe2.nom} 
            </h1>

            <h2>${score.s1} : ${score.s2}</h2>
            ${resultat(statut, score, equipe1, equipe2)}

            ${staffOnly(matchDashboard(match, { staff, onChange: refresh }))}

            ${improsList(impros, equipe1.nom, equipe2.nom, id, refresh)}

            ${statut === 'en_cours' ? staffOnly(improForm(equipe1.nom, equipe2.nom, id, impros.length + 1, refresh)) : ''}
        `;
    };

    const refresh = async () => {
        const [match, impros] = await Promise.all([getMatch(id), getImprosParMatch(id)]);
        if (staff === null) staff = await getStaff(match.tournoi.annee_saison);
        render(refreshableImprosData(match, impros), improDataContainer);
        return match;
    };

    const { equipe1, equipe2 } = await refresh();

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item"><a href="#/matchs">Matchs</a></li>
                <li class="breadcrumb-item active" aria-current="page">${equipe1.nom} vs ${equipe2.nom}</li>
            </ol>
        </nav>

        ${improDataContainer}

        ${lienMain()}
    `;
}
