import { html } from 'lit-html';

import { breadcrumb } from '../components/breadcrumb';

import { getEquipes } from './api';

import { equipesList } from './equipesList';

export const lienEquipes = (saison) => html`
    <a href="#/equipes/${saison ?? ''}">Équipes</a>
`;

export async function pageEquipes(saison){
    const equipes = await getEquipes(saison);

    return html`
        ${breadcrumb([], 'equipes')}

        ${equipesList(equipes)}
        `
}
