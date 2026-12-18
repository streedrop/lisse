import { html } from 'lit-html';

import { getCoachs } from './api';

import { lienMain } from '../main/main';
import { coachsList } from './coachsList';

export const lienCoachs = (saison) => html`
    <a href="#/coachs/${saison ?? ''}">Coachs</a>
`;

export async function pageCoachs(saison){
    const coachs = await getCoachs(saison);

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item active" aria-current="page">Coachs</li>
            </ol>
        </nav>

        <h1>Coachs de la LISSE</h1>

        ${coachsList(coachs)}

        ${lienMain()}
    `;
}
