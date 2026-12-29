import { html } from "lit-html";

import { Modal } from 'bootstrap';

import { partition } from "../helpers/array";

import { createMatch } from "./api";
import { equipePicker } from "./components/FormEquipePicker";
import { getEquipesParSaison } from "../equipes/api";
import { notifyError, notifySuccess } from "../components/toastNotification";
import { formatTime } from "../helpers/date";

export async function matchForm(id_tournoi, annee, onChange){

    function onShow(e) {
        // relatedTarget is the element that opened the modal
        const plateau = e.relatedTarget?.dataset.plateau ?? '';
        
        e.target.querySelector('#plateau').value = plateau;
        e.target.querySelector('#plateau').disabled = Boolean(plateau);
        
        const heure_debut = e.relatedTarget?.dataset.heure ?? '';

        e.target.querySelector('#heure_debut').value = formatTime(heure_debut);
        e.target.querySelector('#heure_debut').disabled = Boolean(heure_debut);
        
    }

    async function onSubmit(e) {
        e.preventDefault();
        const data = new FormData(e.target);

        const textOrNull = (name) => data.get(name)?.trim() || null;

        const match = {
            id_tournoi,
            id_equipe1: data.get('id_equipe1'),
            id_equipe2: data.get('id_equipe2'),
            heure_debut: textOrNull('heure_debut'),
            statut: 'planifie',
            plateau: textOrNull('plateau')
        };

        try {
            await createMatch(match); // Créer match
            Modal.getOrCreateInstance(e.target.closest('.modal')).hide(); // Fermer modal
            e.target.reset(); // Vider formulaire
            picker.reset(); // Remettre le sélecteur à "cadet"
            await onChange(); // Re-render les matchs
            notifySuccess("Match créé.");
        } catch (err) {
            notifyError("Erreur lors de la création.")
            console.error(err);
        }
    }

    const equipes = await getEquipesParSaison(annee);

    const [juv, cad] = partition(equipes, (e) => e.is_juv);

    const picker = equipePicker({ cad, juv });

    return html`
    <div class="modal" id="matchForm" tabindex="-1" @show.bs.modal=${onShow}>
        <div class="modal-dialog">
            <form @submit=${onSubmit} class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Ajouter un match</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body d-flex flex-column gap-3">

                    ${picker.template}

                    <div class="d-flex gap-3">
                        <div>
                            <label class="form-label" for="heure_debut">Heure</label>
                            <select class="form-select" id="heure_debut" name="heure_debut" aria-label="Heure">
                                <option selected value="">À définir</option>
                                <option value="09:00">9h à 10h</option>
                                <option value="10:00">10h à 11h</option>
                                <option value="11:00">11h à 12h</option>
                                <option value="12:00">12h à 13h</option>
                                <option value="13:00">13h à 14h</option>
                                <option value="14:00">14h à 15h</option>
                                <option value="15:00">15h à 16h</option>
                                <option value="16:00">16h à 17h</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-label" for="plateau">Plateau</label>
                            <select class="form-select" id="plateau" name="plateau" aria-label="Plateau">
                                <option selected value="">À définir</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                            </select>
                        </div>
                    </div>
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
