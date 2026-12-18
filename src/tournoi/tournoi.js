import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getTournoi } from './api';

import { formatDate } from '../helpers/date';

export function lienTournoi(tournoi) {
    return html`
        <a href="#/tournoi/${tournoi.id}">Tournoi du ${tournoi.date}</a>
    `;
}

export async function pageTournoi(id){
    const { date, ecole_hote } = await getTournoi(id);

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
        ${lienMain()}
    `;
}
