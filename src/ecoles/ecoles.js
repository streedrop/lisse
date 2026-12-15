import { html } from 'lit-html';

import { backMain } from '../main/back';

import { getEcoles } from './api';

import { lienEcole } from './ecole';

export const lienEcoles = () => html`
    <a href="#/ecoles">Écoles</a>
`;

export async function pageEcoles(){
    const ecoles = await getEcoles();

    return html`
        <h1>Écoles de la LISSE</h1>
        <ul class="list-group">
        ${ecoles.map((ecole) => html`<li class="list-group-item">${lienEcole(ecole.id, ecole.nom)}</li>`)}
        </ul>
        ${backMain()}
    `;
}
