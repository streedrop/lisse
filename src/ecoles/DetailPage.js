import { html } from 'lit-html';

import { breadcrumb } from '../components/breadcrumb';

import { photo, publicUrl } from '../photo';

import { getEcole } from './api';
import { getEquipesParEcole } from '../equipes/api';
import { equipesList } from '../equipes/List';

export async function pageEcole({ id, saison }){
    const { nom, adresse } = await getEcole(id);
    const equipes = await getEquipesParEcole(id, saison);

    return html`
        ${breadcrumb(['ecoles'], nom)}

        <div class="card text-bg-dark overflow-hidden">
            <img src="${publicUrl('ecole', `${id}.jpg`)}" class="card-img" alt="${nom}"
                style="height: 275px; object-fit: cover; object-position: middle;">

            <div class="card-img-overlay d-flex flex-column justify-content-end"
                style="background: linear-gradient(transparent 40%, rgba(0, 0, 0, .75));">
                <h1 class="card-title mb-0">${nom}</h1>
                <p class="card-text small">${adresse}</p>
            </div>
        </div>

        ${equipesList(equipes)}
    `;
}
