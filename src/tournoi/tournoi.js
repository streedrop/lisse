import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getTournoi } from './api';

import { formatDate } from '../helpers/date';
import { getMatchsParTournoi } from '../match/api';
import { matchListItem } from '../match/matchListItem';

export async function pageTournoi(id){
    const { numero, date, ecole_hote } = await getTournoi(id);
    const matchs = await getMatchsParTournoi(id);

    const p1 = matchs.filter(m => m.plateau == 1)
    const p2 = matchs.filter(m => m.plateau == 2)

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item"><a href="#/tournois">Tournois</a></li>
                <li class="breadcrumb-item active" aria-current="page">Tournoi ${numero}</li>
            </ol>
        </nav>

        <h1>Tournoi ${numero}</h1>
        <p>${formatDate(date)}</p>
        <p>${ecole_hote?.nom}</p>
        <div class="d-flex gap-2">
            <div class="list-group w-50">
                ${p1.map((match) => matchListItem(match))}
            </div>
            <div class="list-group w-50">
                ${p2.map((match) => matchListItem(match))}
            </div>
        </div>
        ${lienMain()}
    `;
}
