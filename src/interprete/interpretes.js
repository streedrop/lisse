import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getInterpretes } from './api';
import { lienInterprete } from './interprete';

export const lienInterpretes = () => html`
    <a href="#/interpretes">Interprètes</a>
`;

export async function pageInterpretes(){
    const interpretes = await getInterpretes();

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item active" aria-current="page">Interprètes</li>
            </ol>
        </nav>

        <h1>Interprètes de la LISSE</h1>
        <ul class="list-group">
        ${interpretes.map((interprete) => html`<li class="list-group-item">${lienInterprete(interprete.prenom, interprete.nom, interprete.is_cap, interprete.secondaire)}</li>`)}
        </ul>
        ${lienMain()}
    `;
}
