import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getTournoi } from './api';

import { formatDate } from '../helpers/date';
import { getMatchsParTournoi } from '../match/api';
import { matchListItem } from '../match/matchListItem';

export function lienTournoi(tournoi) {
    const { id, date } = tournoi;
    return html`
        <a href="#/tournoi/${id}">Tournoi du ${formatDate(date)}</a>
    `;
}

export async function pageTournoi(id){
    const { date, ecole_hote } = await getTournoi(id);
    const matchs = await getMatchsParTournoi(id);

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item"><a href="#/tournois">Tournois</a></li>
                <li class="breadcrumb-item active" aria-current="page">Tournoi du ${formatDate(date)}</li>
            </ol>
        </nav>

        <h1>Tournoi du ${formatDate(date)}</h1>
        <p>${ecole_hote.nom}</p>
        <div class="list-group w-50">
            ${matchs.map((match) => matchListItem(match))}
        </div>
        ${lienMain()}
    `;
}
