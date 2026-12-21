import { html } from 'lit-html';

import { photoCard, publicUrl } from '../photo';

export function staffCard(staff){
    const { id, prenom, nom, photo } = staff;

    return html`
            <div class="card" style="width: 18rem;">
                ${photoCard(publicUrl('staff', photo), `${prenom} ${nom}`, 275)}
                <div class="card-body">
                    <h5 class="card-title">${prenom.toUpperCase()}</h5>
                    <h6 class="card-subtitle mb-2 text-body-secondary">${id === 1 ? "Coordonatrice" : "Arbitre"}</h6>
                </div>
            </div>
        `;
}
