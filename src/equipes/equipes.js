import { html } from 'lit-html';

import { backMain } from '../main/back';

import { getEquipes } from './api';

export const lienEquipes = () => html`
    <a href="#/equipes">Équipes</a>
`;

export async function pageEquipes(){
    const equipes = await getEquipes();

    return html`
        <h1>Équipes de la LISSE</h1>
        <ul class="list-group">
        ${equipes.map((equipe) => html`<li class="list-group-item">${equipe.nom ?? equipe.ecole.nom} ${equipe.is_juv ? "(Juvénile)" : "(Cadet)"}</li>`)}
        </ul>
        ${backMain()}
    `;
}
