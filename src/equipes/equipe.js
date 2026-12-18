import { html } from 'lit-html';

import { lienMain } from '../main/main';

import { getEquipe } from './api';

import { getInterpretesParEquipe } from '../interprete/api';
import { interpreteCard } from '../interprete/interpreteCard';
import { getCoachsParEquipe } from '../coach/api';
import { coachCard } from '../coach/coachCard';
import { photo, publicUrl } from '../photo';

export function lienEquipe(equipe) {
    return html`
        <a href="#/equipe/${equipe.id}">${equipe?.nom ?? equipe.ecole.nom} (${equipe.is_juv ? "Juvénile" : "Cadet"})</a>
    `;
}

export async function pageEquipe(id){
    const { ecole, nom, is_juv, annee_saison } = await getEquipe(id);
    const coachs = await getCoachsParEquipe(id);
    const interpretes = await getInterpretesParEquipe(id);

    const nomEquipe = nom ?? ecole.nom;

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item"><a href="#/equipes">Équipes</a></li>
                <li class="breadcrumb-item active" aria-current="page">${nomEquipe}</li>
            </ol>
        </nav>

        <h1>${nomEquipe}</h1>
        <p>Équipe ${is_juv ? "juvénile" : "cadette"} de la saison ${annee_saison}</p>
        ${photo(publicUrl(`equipe/${id}.jpg`), `${nom}`, 400, 400)}
        ${coachs.length > 0 ? html`
            <section id="coachs">
                <h2>Coach${coachs.length > 1 ? "s" : ""}</h2>
                <div class="d-flex flex-wrap gap-3">
                    ${coachs.map((coach) => coachCard(coach, true))}
                </div>
            </section>
        ` : ''}
        ${interpretes.length > 0 ? html`
            <section id="interpretes">
                <h2>Interprète${interpretes.length > 1 ? "s" : ""}</h2>
                <div class="d-flex flex-wrap gap-3">
                    ${interpretes.map((interprete) => interpreteCard(interprete))}
                </div>
            </section>
        ` : ''}
        ${lienMain()}
    `;
}
