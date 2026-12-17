import { html } from "lit-html";

export function interpreteListItem(interprete) {
    const { is_cap, prenom, nom, secondaire } = interprete;

    return html`
    <li class="list-group-item d-flex gap-3">
        <span class="${is_cap ? "" : "invisible"}">(C)</span>
        <span class="fw-bold">${prenom} ${nom}</span>
        <span class="ms-auto text-secondary">${secondaire ? `Secondaire ${secondaire}` : ""}</span>
    </li>
    `;
}
