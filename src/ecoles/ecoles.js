import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getEcoles } from './api';

import { ecoleCard } from './ecoleCard';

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
        <div class="d-flex flex-wrap justify-content-between row-gap-3">
            ${ecoles.map((ecole) => ecoleCard(ecole))}
        </div>
        ${lienMain()}
    `;
}
