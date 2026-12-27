import { html } from 'lit-html';

import { publicUrl, photoCard } from '../photo';

import { formatDate } from '../helpers/date';

export function tournoiCard(tournoi) {
    const { id, numero, date, ecole_hote, photo } = tournoi;
    return html`
        <div class="card" style="width: 18rem;">
            ${photoCard(publicUrl('tournoi', photo), date, 275)}
            <div class="card-body">
                <h5 class="card-title">Tournoi ${numero}</h5>
                <p class="card-text">${date ? formatDate(date) : "Date à déterminer"}</p>
                <p class="card-text">${ecole_hote ? ecole_hote.nom : "Lieu à déterminer"}</p>
                <a href="#/tournoi/${id}" class="btn btn-primary">Voir</a>
            </div>
        </div>
    `;
}
