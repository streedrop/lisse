import { html } from "lit-html";

export function interpreteListItem(interprete) {
    const { id_equipe, is_cap, prenom, nom, secondaire } = interprete;

    return html`
    <a href="#/equipe/${id_equipe}/interpretes" class="list-group-item list-group-item-action d-flex gap-3">
        <span class="${is_cap ? "" : "invisible"}">(C)</span>
        <span class="fw-bold">${prenom} ${nom}</span>
        <span class="ms-auto text-secondary">${secondaire ? `Secondaire ${secondaire}` : ""}</span>
    </a>
    `;
}
