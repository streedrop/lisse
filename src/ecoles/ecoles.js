import { html } from 'lit-html';

import { breadcrumb } from '../components/breadcrumb';

import { getEcoles } from './api';

import { ecoleCard } from './ecoleCard';

export const lienEcoles = () => html`
    <a href="#/ecoles">Écoles</a>
`;

export async function pageEcoles(){
    const ecoles = await getEcoles();

    return html`
        ${breadcrumb([], 'ecoles')}

        <h1>Écoles</h1>
        <div class="d-flex flex-wrap justify-content-between row-gap-3">
            ${ecoles.map((ecole) => ecoleCard(ecole))}
        </div>
    `;
}
