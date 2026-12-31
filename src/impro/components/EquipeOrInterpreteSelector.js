import { html, render } from "lit-html";

export function equipeOrInterpreteSelector(equipes, interpretes) {

    const { equipe1, equipe2 } = equipes;
    const { interpretes1, interpretes2 } = interpretes;

    const container = document.createElement('div');

    const interpreteSelector = html`
        <div>
            <label class="form-label" for="interprete">Interprète</label>
            <select class="form-select" id="interprete" name="id_interprete">
                <option selected disabled value="">Choisir l'interprète</option>
                <optgroup label="${equipe1.nom}">
                    ${interpretes1.map(i => html`
                        <option value="${i.id}">${i.prenom} ${i.nom}</option>
                    `)}
                </optgroup>
                <optgroup label="${equipe2.nom}">
                    ${interpretes2.map(i => html`
                        <option value="${i.id}">${i.prenom} ${i.nom}</option>
                    `)}
                </optgroup>
            </select>
        </div>
    `

    const equipeSelector = html`
        <div>
            <label class="form-label" for="equipe">Équipe</label>
            <select class="form-select" id="equipe" name="id_equipe">
                <option selected disabled value="">Choisir l'équipe</option>
                <option value="${equipe1.id}">${equipe1.nom}</option>
                <option value="${equipe2.id}">${equipe2.nom}</option>
            </select>
        </div>
    `

    function refresh(interpreteSelect) {
        render(html`
            ${interpreteSelect ? interpreteSelector : equipeSelector}
        `, container);
    }

    refresh(false);

    return html`
        <div class="d-flex gap-3">
            <div class="form-check">
                <input class="form-check-input" type="radio" name="cible" id="toute" checked @change=${() => refresh(false)}>
                <label class="form-check-label" for="toute">
                    Toute l'équipe
                </label>
            </div>
            <div class="form-check">
                <input class="form-check-input" type="radio" name="cible" id="un" @change=${() => refresh(true)}>
                <label class="form-check-label" for="un">
                    Un(e) interprète
                </label>
            </div>
        </div>
        ${container}
    `
}
