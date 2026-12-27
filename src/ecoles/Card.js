import { html } from 'lit-html';

import { publicUrl, photoCard } from '../photo';

export function ecoleCard(ecole) {
    const { id, nom, adresse } = ecole;
    return html`
        <div class="card" style="width: 18rem;">
            ${photoCard(publicUrl('ecole', `${id}.jpg`), nom, 175)}
            <div class="card-body">
                <h5 class="card-title">${nom}</h5>
                <p class="card-text">${adresse}</p>
                <a href="#/ecole/${id}" class="btn btn-primary">Voir</a>
            </div>
        </div>
    `;
}
