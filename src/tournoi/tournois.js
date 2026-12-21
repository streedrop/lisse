import { html } from 'lit-html';

import { breadcrumb } from '../components/breadcrumb';

import { getTournois } from './api';

import { tournoisList } from './tournoisList';

export const lienTournois = (saison) => html`
    <a href="#/tournois/${saison ?? ''}">Tournois</a>
`;

export async function pageTournois(saison){
    const tournois = await getTournois(saison);

    return html`
        ${breadcrumb([], 'tournois')}

        ${tournoisList(tournois)}
    `;
}
