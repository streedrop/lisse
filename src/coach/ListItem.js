import { html } from "lit-html";

export function coachListItem(coach) {
    const { id_equipe, prenom, nom, equipe } = coach;

    return html`
        <a href="#/equipe/${equipe.id}/coachs" class="list-group-item list-group-item-action d-flex gap-3">
            <span class="fw-bold">${prenom} ${nom}</span>
            <span class="ms-auto text-secondary">${equipe?.nom}</span>
        </a>
    `;
}
