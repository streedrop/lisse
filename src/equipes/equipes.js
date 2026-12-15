import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getEquipes } from './api';

import { lienEquipe } from './equipe';

export const lienEquipes = () => html`
    <a href="#/equipes">Équipes</a>
`;

export async function pageEquipes(){
    const equipes = await getEquipes();

    return html`
        <h1>Équipes de la LISSE</h1>
        <ul class="list-group">
        ${equipes.map((equipe) => html`<li class="list-group-item">${lienEquipe(equipe.id, equipe.nom ?? equipe.ecole.nom, equipe.is_juv)}</li>`)}
        </ul>
        ${lienMain()}
    `;
}
