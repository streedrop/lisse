import { html } from "lit-html";

import { formatTime } from "../helpers/date";

export function matchListItem(match) {
    const { id, equipe1, equipe2, heure_debut, score_equipe1, score_equipe2 } = match;

    return html`
    <a href="#/match/${id}" class="list-group-item list-group-item-action d-flex gap-3">
        <span class="fw-bold">${equipe1.nom} vs ${equipe2.nom}</span>
        <span class="ms-auto text-secondary">${formatTime(heure_debut)}</span>
    </a>
    `;
}
