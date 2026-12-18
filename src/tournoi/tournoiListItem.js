import { html } from "lit-html";
import { formatDate } from "../helpers/date";

export function tournoiListItem(tournoi) {
    const { id, ecole_hote, date } = tournoi;

    return html`
    <a href="#/tournoi/${id}" class="list-group-item list-group-item-action d-flex gap-3">
        <span class="fw-bold">${formatDate(date)}</span>
        <span class="ms-auto text-secondary">${ecole_hote.nom}</span>
    </a>
    `;
}
