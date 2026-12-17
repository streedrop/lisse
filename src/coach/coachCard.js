import { html } from 'lit-html';

import { photoCard } from '../photo';

export function coachCard(coach){
    const { id, prenom, nom, equipe, photoUrl } = coach;

    return html`
            <div class="card" style="width: 18rem;">
                ${photoCard(photoUrl, `${prenom} ${nom}`, 275)}
                <div class="card-body">
                    <h5 class="card-title">${prenom} ${nom}</h5>
                    <h6 class="card-subtitle mb-2 text-body-secondary">${equipe?.nom}</h6>
                    <a href="#/coach/${id}" class="btn btn-primary">Voir</a>
                </div>
            </div>
        `;
}
