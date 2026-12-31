import { html, render } from "lit-html";
import TomSelect from "tom-select";

import { PENALITES } from "./penalites";

export function penaliteSelector() {
    const penaliteSelector = document.createElement('div');

    render(html`
        <label class="form-label" for="penalite">Pénalité</label>
        <select class="form-select" id="penalite" name="penalite" aria-label="Pénalité" required>
            <option value=""></option>
            ${ Array.from(PENALITES, ([id, nom]) => html`<option value="${id}">${nom}</option>`)}
        </select>
    `, penaliteSelector)

    new TomSelect(penaliteSelector.querySelector('#penalite'), {
        create: true,
        createOnBlur: true,
        // petit regExp pour s'assurer que la personne ne mette pas un chiffre là-dedans
        createFilter: function (input) { return !/^\d+$/.test(input) && this.currentResults.items.length === 0 },
        persist: false,
        placeholder: "Rechercher ou ajouter une pénalité...",

        render: {
            option_create: (data, escape) => `
                <div class="create">
                    Nouvelle pénalité: « ${escape(data.input)} »
                </div>
            `,
            no_results: () => `
                    <div class="no-results">Aucun résultat trouvé</div>
            `
        }
    });

    return penaliteSelector;
}
