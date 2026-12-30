import { html } from "lit-html";

import { getHourInt } from "../helpers/date";

import { adminOnly } from "../components/roleOnly";
import { deleteMatch } from "./api";

import { notifySuccess, notifyError } from "../components/toastNotification";

export function matchListItem(match, onChange) {
    const { id, equipe1, equipe2, heure_debut, statut } = match;

    async function onDelete(id) {
        const message = `Supprimer ce match?${statut == 'termine' ? '\nSupprimer un match terminé est risqué car les données perdues (impros, étoiles, remplaçants, etc.) seront introuvables!' : ''}`
        if (!confirm(message)) return;
        try {
            await deleteMatch(id);
            notifySuccess("Supprimé.");
            onChange();
        } catch (err) {
            notifyError("Erreur lors de la suppression.", err);
        }
    }

    const hourInt = getHourInt(heure_debut)
    const hourString = hourInt ? `${hourInt} H À ${hourInt + 1} H` : `?`

    //TODO: Considérer retirer rounded-pill selon le style voulu (j'aime les deux tbh)
    function statusMessage() {
        return statut === 'planifie' ?
        html`<span class="badge rounded-pill text-bg-warning">Planifié</span>` :
        statut == 'en_cours' ? 
        html`<span class="badge rounded-pill text-bg-danger">En cours</span>` : 
        statut == 'termine' ? 
        html`<span class="badge rounded-pill text-bg-success">Terminé</span>` : '';
    } 

  
    return html`
        <div class="list-group-item list-group-item-action d-flex p-0 border-black match position-relative">
            <span class="col-2 text-center p-2 text-black fw-bold border-end border-black horaire-gris roboto">${hourString}</span>
            <div class="col row g-0">
                <span class="col-4 text-center py-2 text-black fw-bold border-end border-black horaire-blanc roboto">${equipe1.nom.toUpperCase()}</span>
                <span class="col-4 text-center py-2 text-black fw-bold border-end border-black horaire-gris krona">VS</span>
                <span class="col-4 text-center py-2 text-black fw-bold border-end border-black horaire-blanc roboto">${equipe2.nom.toUpperCase()}</span>
            </div>
            <span class="col-2 text-center py-2 px-3 horaire-blanc ${adminOnly("border-end border-black")}">${statusMessage()}</span>
            ${adminOnly(html`
                <span class="col-2 d-flex align-items-center justify-content-center horaire-blanc">
                    <button type="button" ?disabled=${statut === 'en_cours'} class="btn btn-outline-danger position-relative z-2"
                        aria-label="Supprimer le match" @click=${() => onDelete(id)}>
                        <i class="bi bi-trash3" aria-hidden="true"></i>
                    </button>
                </span>
            `)}
            <a href="#/match/${id}" class="stretched-link"
                aria-label="Ouvrir le match ${equipe1.nom} contre ${equipe2.nom}"></a>
        </div>
    `;
}
