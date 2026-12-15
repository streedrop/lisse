import { html } from 'lit-html';
import { photoCard } from '../photo';

import { lienMain } from '../main/main';

import { getEquipe } from './api';

import { getInterpretesParEquipe } from '../interprete/api';
import { lienInterprete } from '../interprete/interprete';
import { getCoachsParEquipe } from '../coach/api';
import { lienCoach } from '../coach/coach';

export function lienEquipe(equipe) {
    return html`
        <a href="#/equipe/${equipe.id}">${equipe.nom ?? equipe.ecole.nom} (${equipe.is_juv ? "Juvénile" : "Cadet"})</a>
    `;
}

export async function pageEquipe(id){
    const equipe = await getEquipe(id);
    const coachs = await getCoachsParEquipe(id);
    const interpretes = await getInterpretesParEquipe(id);

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item"><a href="#/equipes">Équipes</a></li>
                <li class="breadcrumb-item active" aria-current="page">${equipe.nom ?? equipe.ecole.nom}</li>
            </ol>
        </nav>

        <h1>${equipe.nom ?? equipe.ecole.nom}</h1>
        <p>Équipe ${equipe.is_juv ? "juvénile" : "cadette"}</p>
        ${coachs.length > 0 ? html`
            <section>
                <h2>Coach${coachs.length > 1 ? "s" : ""}</h2>
                <div class="d-flex flex-wrap justify-content-between row-gap-3">
                    ${coachs.map((coach) => html`
                        <div class="card" style="width: 18rem;">
                            ${photoCard(`coach/${coach.id}.jpg`, `${coach.prenom} ${coach.nom}`, 275)}
                            <div class="card-body">
                                <h5 class="card-title">${coach.prenom} ${coach.nom}</h5>
                                <a href="#/coach/${coach.id}" class="btn btn-primary">Voir</a>
                            </div>
                        </div>
                    `)}
                </div>
            </section>
        ` : ''}
        ${interpretes.length > 0 ? html`
            <section>
                <h2>Interprète${interpretes.length > 1 ? "s" : ""}</h2>
                <ul class="list-group">
                ${interpretes.map((interprete) => html`<li class="list-group-item">${lienInterprete(interprete)}</li>`)}
                </ul>
            </section>
        ` : ''}
        ${lienMain()}
    `;
}
