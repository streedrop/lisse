import { html } from "lit-html";

import { getHourInt } from "../helpers/date";

export function matchListItem(match) {
    const { id, equipe1, equipe2, heure_debut, statut, plateau } = match;

    const hourInt = getHourInt(heure_debut) ?? '?'

    //TODO: Considérer retirer rounded-pill selon le style voulu (j'aime les deux tbh)
    function statusMessage() {
        return statut == 'en_cours' ? 
        html`<span class="badge rounded-pill text-bg-danger">En cours</span>` : 
        statut == 'termine' ? 
        html`<span class="badge rounded-pill text-bg-success">Terminé</span>` : ''
    } 

    return html`
    <a href="#/match/${id}" class="list-group-item list-group-item-action d-flex p-0 border-black match">
        <span class="col-2 text-center p-2 text-black fw-bold border-end border-black horaire-gris roboto">${hourInt} H À ${hourInt ? hourInt + 1 : '?'} H</span>
        <span class="col-3 text-center py-2 text-black fw-bold border-end border-black roboto">${equipe1.nom.toUpperCase()}</span>
        <span class="col-2 text-center py-2 text-black fw-bold border-end border-black horaire-gris krona">VS</span>
        <span class="col-3 text-center py-2 text-black fw-bold border-end border-black roboto">${equipe2.nom.toUpperCase()}</span>
        <span class="col-2 text-center py-2 px-3">${statusMessage()}</span>
        <!--<span class="text-secondary col-2 text-center">${plateau ? `Plateau ${plateau}` : ''}</span>-->
    </a>
    `;
}
