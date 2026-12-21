import { html } from 'lit-html';

import { breadcrumb } from '../components/breadcrumb';

import { getCoachs } from './api';

import { coachsList } from './coachsList';

export const lienCoachs = (saison) => html`
    <a href="#/coachs/${saison ?? ''}">Coachs</a>
`;

export async function pageCoachs(saison){
    const coachs = await getCoachs(saison);

    return html`
        ${breadcrumb([], 'coachs')}

        ${coachsList(coachs)}
    `;
}
