import { html } from 'lit-html';

export function lienInterprete(prenom, nom, is_cap, secondaire) {
    return html`
        ${is_cap ? "(C)" : ""}
        ${prenom} ${nom}
        ${secondaire ? `(Secondaire ${secondaire})` : ""}
    `;
}
