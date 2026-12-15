import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getCoachs } from './api';

import { lienCoach } from './coach';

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
        <ul class="list-group">
        ${coachs.map((coach) => html`<li class="list-group-item">${lienCoach(coach.id, coach.prenom, coach.nom)} (${coach.equipe.nom})</li>`)}
        </ul>
        ${lienMain()}
    `;
}
