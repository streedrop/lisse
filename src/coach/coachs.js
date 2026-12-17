import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getCoachs } from './api';

import { coachCard } from './coachCard';

export const lienCoachs = () => html`
    <a href="#/coachs">Coachs</a>
`;

export async function pageCoachs(){
    const coachs = await getCoachs();

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item active" aria-current="page">Coachs</li>
            </ol>
        </nav>

        <h1>Coachs de la LISSE</h1>
        <div class="d-flex flex-wrap justify-content-between row-gap-3">
            ${coachs.map((coach) => coachCard(coach))}
        </div>
        ${lienMain()}
    `;
}
