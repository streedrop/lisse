import { html } from "lit-html";

export function staffListItem(staff) {
    const { prenom, nom } = staff;

    return html`
        <div class="list-group-item d-flex gap-3">
            <span class="fw-bold">${prenom} ${nom}</span>
            <span class="ms-auto text-secondary">Rôle ig</span>
        </div>
    `;
}
