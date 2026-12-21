import { html } from 'lit-html';

import { breadcrumb } from '../components/breadcrumb';

import { getInterpretes } from './api';

import { interpretesList } from './interpretesList';

export const lienInterpretes = (saison) => html`
    <a href="#/interpretes/${saison ?? ''}">Interprètes</a>
`;


export async function pageInterpretes(saison){
    const interpretes = await getInterpretes(saison);

    return html`
        ${breadcrumb([], 'interpretes')}

        <h1>Interprètes</h1>

        ${interpretesList(interpretes)}
    `;
}
