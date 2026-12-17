import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getInterpretes } from './api';
import { interpreteListItem } from './interpreteListItem';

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
        <div class="list-group w-50">
            ${interpretes.map((interprete) => interpreteListItem(interprete))}
        </div>
        ${lienMain()}
    `;
}
