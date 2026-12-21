import { html } from "lit-html"

export function saisonSection(annee, contenu) {
    return html`
        <section class="mb-3">
            <h3>Saison ${annee}</h3>
            ${contenu}
        </section>
    `
}
