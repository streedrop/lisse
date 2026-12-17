import { html } from 'lit-html';

import { photo, publicUrl } from '../photo';
import { lienMain } from '../main/main';

import { getCoach } from './api';

export async function pageCoach(id){
    const {prenom, nom, equipe, photoUrl} = await getCoach(id);

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item"><a href="#/coachs">Coachs</a></li>
                <li class="breadcrumb-item active" aria-current="page">${prenom} ${nom}</li>
            </ol>
        </nav>

        <h1>${prenom} ${nom}</h1>
        <p>Coach pour l'équipe ${equipe.nom}</p>
        ${photo(photoUrl, `${prenom} ${nom}`, 400, 400)}
        ${lienMain()}
    `;
}
