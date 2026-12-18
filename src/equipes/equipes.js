import { html } from 'lit-html';

import { getEquipes } from './api';

import { equipesList } from './equipesList';

import { lienMain } from '../main/main';

export const lienEquipes = (saison) => html`
    <a href="#/equipes/${saison ?? ''}">Équipes</a>
`;

export async function pageEquipes(saison){
    const equipes = await getEquipes(saison);

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item active" aria-current="page">Équipes</li>
            </ol>
        </nav>
        
        <h1>Équipes de la LISSE</h1>

        ${equipesList(equipes)}

        ${lienMain()}
        `
}
