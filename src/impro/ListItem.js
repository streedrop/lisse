import { html } from "lit-html";

import { deleteImpro } from "./api";
import { staffOnly } from "../components/roleOnly";
import { notifyError, notifySuccess } from "../components/toastNotification";
import { PENALITES } from "./components/penalites";
import { isStaff } from "../security/role";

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

function resolvePenalite(p){
    // Qui reçoit la pénalité ?
    let to = '';

    // Pas d'ID interprète, c'est une pénalité d'équipe
    if(!p.id_interprete)
        to = p.equipe.nom ?? '';
    // ID interprète et objet interprète, on affiche les informations (numéro conditionnel car certaines équipes ne donnent pas de numéro à leurs joueurs)
    else if (!!p.interprete)
        to = `${p.interprete.prenom} ${p.interprete.nom} (${p.interprete.equipe.nom}${p.interprete.numero ? ` #${p.interprete.numero}` : ''})`;
    // ID interprète mais pas d'interprète, on n'a pas accès aux données des interprètes
    else
        to = `Interprète (${p.equipe.nom})`;

    return html`
        <span class="text-secondary">
            <span class="badge text-bg-danger">Pénalité</span>
            ${p.id_penalite ? PENALITES.get(p.id_penalite) : p.titre_si_autre ?? 'Pénalité'} 
            -
            ${to}
        </span>
    `
}

export function improListItem(statut, impro, improWinner, onChange) {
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

    const { id, numero, theme, categorie, duree, nb_interpretes, is_comparee, is_mixte, penalite } = impro;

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
            ${penalite.length ? html`
                <div class="row">
                    ${penalite.map((p) => resolvePenalite(p))}
                </div>
            `: ''}
            <div class="row">
                ${ statut === 'en_cours' && isStaff() ? html`
                    <div class="col-3 align-self-end">
                        <button type="button" class="btn btn-outline-danger" aria-label="Supprimer l'impro" @click=${() => onDelete(id)}>
                            <i class="bi bi-trash3" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="btn btn-outline-danger" data-bs-toggle="modal" data-bs-target="#penaliteForm" data-id_impro="${id}">
                            <i class="bi bi-exclamation-octagon" aria-hidden="true"></i>
                        </button>
                    </div>
                ` : ''}
                <span class="col fw-bold text-end align-self-center">${improWinner}</span>
            </div>
        </div>
    `;
}
