import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getTournois } from './api';

import { tournoisList } from './tournoisList';

export const lienTournois = (saison) => html`
    <a href="#/tournois/${saison ?? ''}">Tournois</a>
`;

export async function pageTournois(saison){
    const tournois = await getTournois(saison);

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item active" aria-current="page">Tournois</li>
            </ol>
        </nav>

        <h1>Tournois</h1>

        ${tournoisList(tournois)}

        ${lienMain()}
    `;
}
