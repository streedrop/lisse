import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getEcoles } from './api';

import { lienEcole } from './ecole';

export const lienEcoles = () => html`
    <a href="#/ecoles">Écoles</a>
`;

export async function pageEcoles(){
    const ecoles = await getEcoles();

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item active" aria-current="page">Écoles</li>
            </ol>
        </nav>

        <h1>Écoles de la LISSE</h1>
        <ul class="list-group">
        ${ecoles.map((ecole) => html`<li class="list-group-item">${lienEcole(ecole.id, ecole.nom)}</li>`)}
        </ul>
        ${lienMain()}
    `;
}
