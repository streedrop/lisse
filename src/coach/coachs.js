import { html } from 'lit-html';
import { photoCard } from '../photo';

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
        <div class="d-flex flex-wrap justify-content-between row-gap-3">
            ${coachs.map((coach) => html`
                <div class="card" style="width: 18rem;">
                    ${photoCard(`coach/${coach.id}.jpg`, `${coach.prenom} ${coach.nom}`, 275)}
                    <div class="card-body">
                        <h5 class="card-title">${coach.prenom} ${coach.nom}</h5>
                        <h6 class="card-subtitle mb-2 text-body-secondary">${coach.equipe.nom}</h6>
                        <a href="#/coach/${coach.id}" class="btn btn-primary">Voir</a>
                    </div>
                </div>
            `)}
        </div>
        ${lienMain()}
    `;
}
