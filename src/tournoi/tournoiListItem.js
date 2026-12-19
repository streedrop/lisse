import { html } from "lit-html";
import { formatDate } from "../helpers/date";

export function tournoiListItem(tournoi) {
    const { id, numero, ecole_hote, date } = tournoi;

    return html`
    <a href="#/tournoi/${id}" class="list-group-item list-group-item-action d-flex gap-3">
        <span class="fw-bold col-3">Tournoi ${numero}</span>
        <span class="text-secondary col-3">${date ? formatDate(date) : "Date à déterminer"}</span>
        <span class="text-secondary col-6">${ecole_hote ? ecole_hote.nom : "Lieu à déterminer"}</span>
    </a>
    `;
}
