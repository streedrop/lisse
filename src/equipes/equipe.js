import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getEquipe } from './api';

import { getInterpretesParEquipe } from '../interprete/api';
import { lienInterprete } from '../interprete/interprete';
import { getCoachsParEquipe } from '../coach/api';
import { lienCoach } from '../coach/coach';

export function lienEquipe(id, nom, is_juv) {
    return html`
        <a href="#/equipe/${id}">${nom} (${is_juv ? "Juvénile" : "Cadet"})</a>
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
                <ul class="list-group">
                ${coachs.map((coach) => html`<li class="list-group-item">${lienCoach(coach.id, coach.prenom, coach.nom)}</li>`)}
                </ul>
            </section>
        ` : ''}
        ${interpretes.length > 0 ? html`
            <section>
                <h2>Interprète${interpretes.length > 1 ? "s" : ""}</h2>
                <ul class="list-group">
                ${interpretes.map((interprete) => html`<li class="list-group-item">${lienInterprete(interprete.prenom, interprete.nom, interprete.is_cap, interprete.secondaire)}</li>`)}
                </ul>
            </section>
        ` : ''}
        ${lienMain()}
    `;
}
