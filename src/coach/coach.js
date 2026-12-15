import { html } from 'lit-html';

import { photo } from '../photo';
import { lienMain } from '../main/main';

import { getCoach } from './api';

export function lienCoach(coach) {
    return html`
        <a href="#/coach/${coach.id}">${coach.prenom} ${coach.nom}</a>
    `;
}

export async function pageCoach(id){
    const coach = await getCoach(id);

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item"><a href="#/coachs">Coachs</a></li>
                <li class="breadcrumb-item active" aria-current="page">${coach.prenom} ${coach.nom}</li>
            </ol>
        </nav>

        <h1>${coach.prenom} ${coach.nom}</h1>
        <p>Coach pour l'équipe ${coach.equipe.nom}</p>
        ${photo(`coach/${coach.id}.jpg`, `${coach.prenom} ${coach.nom}`, 400, 400)}
        ${lienMain()}
    `;
}
