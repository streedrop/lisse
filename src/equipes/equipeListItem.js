import { html } from "lit-html";

export function equipeListItem(equipe) {
    const { id, is_juv, nom, ecole } = equipe;

    return html`
        <a href="#/equipe/${id}" class="list-group-item list-group-item-action d-flex gap-3">
            <span class="fw-bold">${nom ?? ecole.nom}</span>
            <span class="ms-auto text-secondary">${is_juv ? "Juvénile" : "Cadet"}</span>
        </a>
    `;
}
