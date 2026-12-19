import { html } from "lit-html";

import { formatTime } from "../helpers/date";

export function matchListItem(match) {
    const { id, equipe1, equipe2, heure_debut, statut, plateau } = match;

    //TODO: Considérer retirer rounded-pill selon le style voulu (j'aime les deux tbh)
    const statusMessage = statut == 'en_cours' ? html`<span class="badge rounded-pill text-bg-danger">En cours</span>` : ''

    return html`
    <a href="#/match/${id}" class="list-group-item list-group-item-action d-flex">
        <div class="col-8">
            <span class="fw-bold">${equipe1.nom} vs ${equipe2.nom}</span>
            ${statusMessage}
        </div>
        <span class="text-secondary col-2 text-center">Plateau ${plateau}</span>
        <span class="text-secondary col-2 text-end">${formatTime(heure_debut)}</span>
    </a>
    `;
}
