import { html } from "lit-html";

export function staffListItem(staff) {
    const { id, prenom, nom } = staff;

    return html`
        <div class="list-group-item d-flex gap-3">
            <span class="fw-bold">${prenom} ${nom}</span>
            <span class="ms-auto text-secondary">${id === 1 ? "Coordonatrice" : "Arbitre"}</span>
        </div>
    `;
}
