import { html } from 'lit-html';

import { publicPhotoUrl } from '../supabase';
import { lienMain } from '../main/main';

import { getCoach } from './api';

export function lienCoach(id, prenom, nom) {
    return html`
        <a href="#/coach/${id}">${prenom} ${nom}</a>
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
        <img src=${publicPhotoUrl(`coach/${coach.id}.jpg`)} alt="${coach.prenom} ${coach.nom}" class="img-fluid" @error=${(e) => e.target.hidden = true}
         style="width: 400px; height: 400px; object-fit: cover;">
        <br/>
        ${lienMain()}
    `;
}
