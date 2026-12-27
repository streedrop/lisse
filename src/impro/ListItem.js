import { html } from "lit-html";

import { deleteImpro } from "./api";
import { staffOnly } from "../components/roleOnly";
import { notifyError, notifySuccess } from "../components/toastNotification";

function resolveTheme(theme) {
    return theme ?? "(Sans thème)"
}

function resolveCategorie(categorie) {
    return categorie ?? "Libre"
}

function resolveDuree(duree) {
    return duree ?? "Durée inconnue"
}

function resolveNature(is_comparee, is_mixte){
    if(!is_comparee && !is_mixte) return "";
    if(is_comparee && is_mixte) return "Comparée/Mixte";
    if(is_comparee) return "Comparée";
    return "Mixte"; 
}

function resolveNbInterpretes(nb_interpretes){
    return nb_interpretes ?? "Illimité"
}

export function improListItem(impro, improWinner, onChange) {
    async function onDelete(id) {
        if (!confirm('Supprimer cette impro ?')) return;
        try {
            await deleteImpro(id);
            notifySuccess("Supprimée.");
            onChange();
        } catch (err) {
            notifyError("Erreur lors de la suppression.", err);
        }
    }

    const { id, numero, theme, categorie, duree, nb_interpretes, is_comparee, is_mixte } = impro;

    return html`
        <div class="card card-body d-flex flex-column row-gap-3">
            <div class="row">
                <span class="col-6 fw-bold">${numero}. ${resolveTheme(theme)}</span>
                <span class="col-3 text-secondary">${resolveNbInterpretes(nb_interpretes)}</span>
                <span class="col-3 text-secondary text-md-end">${resolveCategorie(categorie)}</span>
            </div>
            <div class="row">
                <span class="col-6 text-secondary">${resolveNature(is_comparee, is_mixte)}</span>
                <span class="col-3 text-secondary">${resolveDuree(duree)}</span>
                <span class="col-3 text-secondary text-md-end"></span>
            </div>
            <div class="row">
                <div class="col-3 align-self-end">
                    ${staffOnly(
                        html`
                        <button type="button" class="btn btn-outline-danger" aria-label="Supprimer l'impro" @click=${() => onDelete(id)}>
                            <i class="bi bi-trash3" aria-hidden="true"></i>
                        </button>
                        `
                    )}
                </div>
                <span class="col-9 fw-bold text-end">${improWinner}</span>
            </div>
        </div>
    `;
}
