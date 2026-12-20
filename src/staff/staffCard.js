import { html } from 'lit-html';

import { photoCard, publicUrl } from '../photo';

export function staffCard(staff){
    const { id, prenom, nom } = staff;

    return html`
            <div class="card" style="width: 18rem;">
                ${photoCard(publicUrl(`staff/${id}.jpg`), `${prenom} ${nom}`, 275)}
                <div class="card-body">
                    <h5 class="card-title">${prenom} ${nom}</h5>
                    <h6 class="card-subtitle mb-2 text-body-secondary">Rôle ou wtv</h6>
                </div>
            </div>
        `;
}
