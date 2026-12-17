import { html } from 'lit-html';

import { photo, publicUrl } from '../photo';
import { lienMain } from '../main/main';

import { getEcole } from './api';
import { getEquipesParEcole } from '../equipes/api';

import { lienEquipe } from '../equipes/equipe';

export function lienEcole(ecole) {
    return html`
        <a href="#/ecole/${ecole.id}">${ecole.nom}</a>
    `;
}

export async function pageEcole(id){
    const { nom, adresse } = await getEcole(id);
    const equipes = await getEquipesParEcole(id);

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item"><a href="#/ecoles">Écoles</a></li>
                <li class="breadcrumb-item active" aria-current="page">${nom}</li>
            </ol>
        </nav>

        <h1>${nom}</h1>
        ${photo(publicUrl(`ecole/${id}.jpg`), nom, 400, 300)}
        <h2>Équipes</h2>
        <ul class="list-group">
            ${equipes.map((equipe) => html`<li class="list-group-item">${lienEquipe(equipe)}</li>`)}
        </ul>
        ${lienMain()}
    `;
}
