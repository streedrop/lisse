import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getMatchs } from './api';

import { matchListItem } from './matchListItem';

export const lienMatchs = (saison) => html`
    <a href="#/matchs/${saison ?? ''}">Matchs</a>
`;

export async function pageMatchs(saison){
    const matchs = await getMatchs(saison);

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item active" aria-current="page">Matchs</li>
            </ol>
        </nav>

        <h1>Matchs de la LISSE</h1>
        <div class="list-group w-50">
            ${matchs.map((match) => matchListItem(match))}
        </div>
        ${lienMain()}
    `;
}
