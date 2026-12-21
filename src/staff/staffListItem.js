import { html } from "lit-html";

export function staffListItem(staff) {
    const { id, prenom, nom } = staff;

    return html`
        <div class="list-group-item d-flex gap-3">
            <span class="dela">${prenom.toUpperCase()} ${nom.toUpperCase()}</span>
            <span class="ms-auto text-secondary raleway">${id === 1 ? "Coordonatrice" : "Arbitre"}</span>
        </div>
    `;
}
