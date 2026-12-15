import { html } from 'lit-html';

import { backMain } from '../main/back';

import { getEcole } from './api';
import { getEquipesParEcole } from '../equipes/api';

import { lienEquipe } from '../equipes/equipe';

export function lienEcole(id, nom) {
    return html`
        <a href="#/ecole/${id}">${nom}</a>
    `;
}

export async function pageEcole(id){
    const ecole = await getEcole(id);
    const equipes = await getEquipesParEcole(id);

    return html`
        <h1>${ecole.nom}</h1>
        <h2>Équipes</h2>
        <ul class="list-group">
        ${equipes.map((equipe) => html`<li class="list-group-item">${lienEquipe(equipe.id, equipe.nom ?? equipe.ecole.nom, equipe.is_juv)}</li>`)}
        </ul>
        ${backMain()}
    `;
}
