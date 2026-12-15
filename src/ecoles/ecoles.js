import { html } from 'lit-html';
import { photoCard } from '../photo';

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
        <div class="d-flex flex-wrap justify-content-between row-gap-3">
            ${ecoles.map((ecole) => html`
                <div class="card" style="width: 18rem;">
                    ${photoCard(`ecole/${ecole.id}.jpg`, ecole.nom, 175)}
                    <div class="card-body">
                        <h5 class="card-title">${ecole.nom}</h5>
                        <p class="card-text">${ecole.adresse}</p>
                        <a href="#/ecole/${ecole.id}" class="btn btn-primary">Voir</a>
                    </div>
                </div>
            `)}
        </div>
        ${lienMain()}
    `;
}
