import { html } from 'lit-html';

import { breadcrumb } from '../components/breadcrumb';

import { getEquipe } from './api';

import { getInterpretesParEquipe } from '../interprete/api';
import { interpreteCard } from '../interprete/interpreteCard';
import { getCoachsParEquipe } from '../coach/api';
import { coachCard } from '../coach/coachCard';
import { photo, publicUrl } from '../photo';

export async function pageEquipe(id){
    const { ecole, nom, is_juv, annee_saison, photo: photoUrl } = await getEquipe(id);
    const coachs = await getCoachsParEquipe(id);
    const interpretes = await getInterpretesParEquipe(id);

    const nomEquipe = nom ?? ecole.nom;

    return html`
        ${breadcrumb(['equipes'], nomEquipe)}

        <h1>${nomEquipe}</h1>
        <p>Équipe ${is_juv ? "juvénile" : "cadette"} de la saison ${annee_saison}</p>
        ${photo(publicUrl('equipe', photoUrl), nom, 400, 400)}

        ${coachs.length > 0 ? html`
            <section id="coachs">
                <h2>Coach${coachs.length > 1 ? "s" : ""}</h2>
                <div class="d-flex flex-wrap gap-3">
                    ${coachs.map((coach) => coachCard({...coach, equipe: {nom: nomEquipe}}, true))}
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
    `;
}
