import { html } from "lit-html";

import { Modal } from 'bootstrap';

import { equipeOrInterpreteSelector } from "./EquipeOrInterpreteSelector";
import { penaliteSelector } from "./PenaliteSelector";

import { notifyError, notifySuccess } from "../../components/toastNotification";

import './styles.css'
import { createPenalite } from "../api";

export function penaliteForm(equipes, onChange){

    let id_impro;

    function onShow(e) {
        //Prefill data?
        id_impro = e.relatedTarget?.dataset.id_impro;
    }

    async function onSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const data = new FormData(form);

        // id_penalite sera Number si choisi dans la liste
        const id_penalite = data.get('penalite');
        const is_existing_id = /^\d+$/.test(id_penalite);

        const is_interprete = data.has('id_interprete');

        // Dans le form, choisir un interprète envoie la value "[id_equipe]-[id_interprete]" alors on doit split.
        // Si on a choisi une équipe, on fake split pour pouvoir utiliser la constante
        const equipe_interprete = is_interprete ? data.get('id_interprete').split('-') : [data.get('id_equipe'), null];

        // Fct rapide pour changer les strings en nombres
        const numberOrNull = (v) => v ? Number(v) : null;

        const penalite = {
            id_impro: numberOrNull(id_impro),
            id_equipe: numberOrNull(equipe_interprete[0]),
            id_interprete: numberOrNull(equipe_interprete[1]),
            id_penalite: is_existing_id ? Number(id_penalite) : null,
            titre_si_autre: !is_existing_id ? id_penalite.trim() || null : null
        };

        try {
            // Créer impro au besoin
            await createPenalite(penalite);
            Modal.getOrCreateInstance(e.target.closest('.modal')).hide(); // Fermer modal
            e.target.reset(); // Vider formulaire
            await onChange(); // Re-render les impros
            notifySuccess("Pénalité ajoutée.");
        } catch (err) {
            notifyError("Erreur lors de la création.")
            console.error(err);
        }
    }

    return html`
    <div class="modal" id="penaliteForm" tabindex="-1" @show.bs.modal=${onShow}>
        <div class="modal-dialog">
            <form @submit=${onSubmit} class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Ajouter une pénalité</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body d-flex flex-column gap-3">
                    ${penaliteSelector()}

                    ${equipeOrInterpreteSelector(equipes)}
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
                    <button type="submit" class="btn btn-primary">Ajouter</button>
                </div>
            </form>
        </div>
    </div>
    `;
}
