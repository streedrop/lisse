import { html } from 'lit-html';

import { publicUrl, photoCard } from '../photo';

import { formatDate } from '../helpers/date';

export function tournoiCard(tournoi) {
    const { id, date, ecole_hote } = tournoi;
    return html`
        <div class="card" style="width: 18rem;">
            ${photoCard(publicUrl(`tournoi/${id}.jpg`), date, 175)}
            <div class="card-body">
                <h5 class="card-title">Tournoi du ${formatDate(date)}</h5>
                <p class="card-text">${ecole_hote.nom}</p>
                <a href="#/tournoi/${id}" class="btn btn-primary">Voir</a>
            </div>
        </div>
    `;
}
