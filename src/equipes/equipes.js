import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getEquipes } from './api';

import { equipeListItem } from './equipeListItem';
import { equipeCard } from './equipeCard';

export const lienEquipes = () => html`
    <a href="#/equipes">Équipes</a>
`;

export async function pageEquipes(){
    const equipes = await getEquipes();

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item active" aria-current="page">Équipes</li>
            </ol>
        </nav>
        
        <h1>Équipes de la LISSE</h1>
        <div class="list-group w-50">
            ${equipes.map((equipe) => equipeListItem(equipe))}
        </div>

        <div class="d-flex flex-wrap gap-3">
            ${equipes.map((equipe) => equipeCard(equipe))}
        </div>
        ${lienMain()}
    `;
}
