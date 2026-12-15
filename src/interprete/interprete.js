import { html } from 'lit-html';

export function lienInterprete(interprete) {
    return html`
        ${interprete.is_cap ? "(C)" : ""}
        ${interprete.prenom} ${interprete.nom}
        ${interprete.secondaire ? `(Secondaire ${interprete.secondaire})` : ""}
    `;
}
