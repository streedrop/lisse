import { html } from 'lit-html';

import { photoCard } from '../photo';

export function coachCard(coach, in_team_view = false){
    const { id_equipe, prenom, nom, equipe, photoUrl } = coach;

    return html`
            <div class="card" style="width: 18rem;">
                ${photoCard(photoUrl, `${prenom} ${nom}`, 275)}
                <div class="card-body">
                    <h5 class="card-title">${prenom} ${nom}</h5>
                    <h6 class="card-subtitle mb-2 text-body-secondary">${equipe?.nom}</h6>
                    ${in_team_view ? '': html`<a href="#/equipe/${id_equipe}/coachs" class="btn btn-primary">Voir l'équipe</a>`}
                    
                </div>
            </div>
        `;
}
