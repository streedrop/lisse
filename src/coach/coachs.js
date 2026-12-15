import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getCoachs } from './api';

export const lienCoachs = () => html`
    <a href="#/coachs">Coachs</a>
`;

export async function pageCoachs(){
    const coachs = await getCoachs();

    return html`
        <h1>Coachs de la LISSE</h1>
        <ul class="list-group">
        ${coachs.map((coach) => html`<li class="list-group-item">${coach.prenom} ${coach.nom} (${coach.equipe.nom})</li>`)}
        </ul>
        ${lienMain()}
    `;
}
