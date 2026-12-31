import { html } from "lit-html"
import { publicUrl } from '../../photo';
import { getHourInt, formatTime, formatDate } from '../../helpers/date';

export function matchHeader(equipes, localisation, statut, score, nb_impros) {
    const [equipe1, equipe2] = equipes;
    const { heure_debut, plateau, date } = localisation;

    return html`
        <div class="card">
            <div class="card-body row align-items-center p-0">
                <div class="col-2 d-flex flex-column gap-3">
                    <img src="${publicUrl('equipe', equipe1.photo)}" class="card-img" alt="${equipe1.nom}" 
                        style="height: 175px; object-fit: cover; object-position: middle;">
                </div>

                <h4 class="col-2 card-title">${equipe1.nom}</h4>
                <h1 class="col-1 text-center">${statut !== 'planifie' ? score.s1 : ''}</h1>
                <div class="col-2 d-flex flex-column gap-3 align-items-center">
                    ${statut === 'planifie' ? html`
                        <span class="badge text-bg-warning">Planifié</span>
                        <span class="badge text-bg-secondary">${formatTime(getHourInt(heure_debut))}, Plateau ${plateau}</span>
                        <span>${formatDate(date)}</span>
                    ` : ''}
                    ${statut === 'en_cours' ? html`
                        <span class="badge text-bg-danger">En cours</span>
                        <span>${nb_impros} impros jouées</span>
                    ` : ''}
                    ${statut === 'termine' ? html`<span class="badge text-bg-success">Final</span>` : ''}
                </div>
                <h1 class="col-1 text-center">${statut !== 'planifie' ? score.s2 : ''}</h1>
                <h4 class="col-2 card-title text-end">${equipe2.nom}</h4>
                <div class="col-2">
                    <img src="${publicUrl('equipe', equipe2.photo)}" class="card-img" alt="${equipe2.nom}" 
                        style="height: 175px; object-fit: cover; object-position: middle;">
                </div>
                
            </div>
        </div>
    `
}
