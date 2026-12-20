import { html } from 'lit-html';

import { publicUrl, photoCard } from '../photo';

export function equipeCard(equipe) {
    const { id, ecole, nom, is_juv, photo } = equipe;

    const nomEquipe = nom ?? ecole.nom;

    return html`
        <div class="card" style="width: 18rem;">
            ${photoCard(publicUrl('equipe', photo), nomEquipe, 275)}
            <div class="card-body">
                <h5 class="card-title">${nomEquipe}</h5>
                <p class="card-text">Équipe ${is_juv ? "juvénile" : "cadette"}</p>
                <a href="#/equipe/${id}" class="btn btn-primary">Voir</a>
            </div>
        </div>
    `;
}
