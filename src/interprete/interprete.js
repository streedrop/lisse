import { html } from 'lit-html';

export function lienInterprete(interprete) {
    const { is_cap, prenom, nom, secondaire } = interprete;

    return html`
        ${is_cap ? "(C)" : ""}
        ${prenom} ${nom}
        ${secondaire ? `(Secondaire ${secondaire})` : ""}
    `;
}
