import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getMatch } from './api';

export function lienMatch(match) {
    const { id, equipe1, equipe2 } = match;
    return html`
        <a href="#/match/${id}">${equipe1.nom} vs ${equipe2.nom}</a>
    `;
}

function resultat(equipe1, equipe2, s1, s2) {
    if (s1 == null || s2 == null) return ''; // match pas encore joué

    if (s1 === s2) return 'Match nul';

    const [gagnant, scoreGagnant, scorePerdant] =
        s1 > s2 ? [equipe1, s1, s2] : [equipe2, s2, s1];

    return `Victoire de ${scoreGagnant} à ${scorePerdant} pour ${gagnant.nom}`;
}

export async function pageMatch(id){
    //TODO: Utiliser heure_debut
    const { equipe1, equipe2, heure_debut, score_equipe1, score_equipe2 } = await getMatch(id);
    const resultat_texte = resultat(equipe1, equipe2, score_equipe1, score_equipe2);

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item"><a href="#/matchs">Matchs</a></li>
                <li class="breadcrumb-item active" aria-current="page">${equipe1.nom} vs ${equipe2.nom}</li>
            </ol>
        </nav>

        <h1>${equipe1.nom} vs ${equipe2.nom}</h1>
        ${resultat_texte ? html`<p>${resultat_texte}</p>` : ''}

        ${lienMain()}
    `;
}
