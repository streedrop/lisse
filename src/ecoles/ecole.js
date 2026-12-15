import { html } from 'lit-html';

import { publicPhotoUrl } from '../supabase';
import { lienMain } from '../main/main';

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
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item"><a href="#/ecoles">Écoles</a></li>
                <li class="breadcrumb-item active" aria-current="page">${ecole.nom}</li>
            </ol>
        </nav>

        <h1>${ecole.nom}</h1>
        <img src=${publicPhotoUrl(`ecole/${ecole.id}.jpg`)} alt=${ecole.nom} class="img-fluid" @error=${(e) => e.target.hidden = true}
         style="width: 400px; height: 300px; object-fit: cover;">
        <h2>Équipes</h2>
        <ul class="list-group">
        ${equipes.map((equipe) => html`<li class="list-group-item">${lienEquipe(equipe.id, equipe.nom ?? equipe.ecole.nom, equipe.is_juv)}</li>`)}
        </ul>
        ${lienMain()}
    `;
}
