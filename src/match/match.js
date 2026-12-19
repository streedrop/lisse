import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getMatch } from './api';

import { improsList } from '../impro/improsList';
import { getImprosParMatch } from '../impro/api';

function resolveScore(impros = []) {
    const s1 = impros.filter((i) => i.point_equipe1).length;
    const s2 = impros.filter((i) => i.point_equipe2).length;

    return { s1, s2 };
}

function resultat(score, equipe1, equipe2) {
    const { s1, s2 } = score;

    if (s1 === s2){
        if (s1 === 0) return "Match pas encore joué";
        return "Match nul";
    }

    const [gagnant, scoreGagnant, scorePerdant] =
        s1 > s2 ? [equipe1, s1, s2] : [equipe2, s2, s1];

    return `Victoire de ${scoreGagnant} à ${scorePerdant} pour ${gagnant.nom}`;
}

export async function pageMatch(id){
    //TODO: Utiliser heure_debut
    const { equipe1, equipe2, heure_debut } = await getMatch(id);
    const impros = await getImprosParMatch(id);

    const score = resolveScore(impros);
    const resultat_texte = resultat(score, equipe1, equipe2);

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item"><a href="#/matchs">Matchs</a></li>
                <li class="breadcrumb-item active" aria-current="page">${equipe1.nom} vs ${equipe2.nom}</li>
            </ol>
        </nav>

        <h1>${equipe1.nom} vs ${equipe2.nom}</h1>
        <h1>${score.s1} : ${score.s2}</h1>
        ${resultat_texte ? html`<p>${resultat_texte}</p>` : ''}

        ${improsList(impros, equipe1.nom, equipe2.nom)}
        
        ${lienMain()}
    `;
}
