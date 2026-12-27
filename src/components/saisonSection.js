import { html } from "lit-html"
import { ONLY_CURRENT_SEASON } from "../security/env"

export function saisonSection(annee, contenu) {
    if(ONLY_CURRENT_SEASON) return contenu;

    return html`
        <section class="mb-4">
            <h3 class="mb-3">Saison ${annee}</h3>
            ${contenu}
        </section>
    `
}
