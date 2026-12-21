import { html, render } from 'lit-html';

function refreshableEquipeSelects(equipes) {
    const options = equipes.map((e) => html`<option value="${e.id}">${e.nom ?? e.ecole.nom}</option>`);

    return html`
        <div>
            <label class="form-label" for="equipe1">Équipe 1</label>
            <select class="form-select" id="equipe1" name="id_equipe1" required>
                <option value="" selected disabled>Sélectionnez une équipe</option>
                ${options}
            </select>
        </div>
        <div>
            <label class="form-label" for="equipe2">Équipe 2</label>
            <select class="form-select" id="equipe2" name="id_equipe2" required>
                <option value="" selected disabled>Sélectionnez une équipe</option>
                ${options}
            </select>
        </div>
    `;
}

export function equipePicker({ cad, juv }) {
    const equipeSelectsContainer = document.createElement('div');

    equipeSelectsContainer.style.display = 'contents';

    const refresh = (equipes) => {
        render(refreshableEquipeSelects(equipes), equipeSelectsContainer);
        equipeSelectsContainer.querySelectorAll('select').forEach((s) => { s.selectedIndex = 0; });
    }
    refresh(cad); // Cadet is checked by default

    const onChange = (e) => refresh(e.target.value === 'cadet' ? cad : juv);

    const template = html`
        <div>
            <div class="form-check form-check-inline">
                <input class="form-check-input" type="radio" name="categorie"
                    id="cadet" value="cadet" checked @change=${onChange}>
                <label class="form-check-label" for="cadet">Cadet</label>
            </div>
            <div class="form-check form-check-inline">
                <input class="form-check-input" type="radio" name="categorie"
                    id="juvenile" value="juvenile" @change=${onChange}>
                <label class="form-check-label" for="juvenile">Juvénile</label>
            </div>
        </div>
        ${equipeSelectsContainer}
    `;

    return { template, reset: () => refresh(cad) };
}
