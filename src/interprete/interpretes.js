import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getInterpretes } from './api';

import { interpretesList } from './interpretesList';

export const lienInterpretes = (saison) => html`
    <a href="#/interpretes/${saison ?? ''}">Interprètes</a>
`;


export async function pageInterpretes(saison){
    const interpretes = await getInterpretes(saison);

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item active" aria-current="page">Interprètes</li>
            </ol>
        </nav>

        <h1>Interprètes de la LISSE</h1>


        ${interpretesList(interpretes)}
        ${lienMain()}
    `;
}
