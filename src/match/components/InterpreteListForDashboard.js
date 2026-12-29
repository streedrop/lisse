import { html } from 'lit-html';

import { interpreteListItemForMatch } from './InterpreteListItemForDashboard';

/**
 * Liste d'interprètes d'une des deux équipes dans la feuille de match. Isolé de InterpreteList car contient beaucoup + de fonctionnalités
 * 
 * @param {'planifie' | 'en_cours' | 'termine'} statut Statut d'un match afin de savoir quelles actions afficher.
 * @param {Object[]} interpretes Informations des interprètes pour les afficher dans la rangée.
 * @param {Object[]} remplacants_potentiels Informations sur les remplaçants potentiel pour populer la liste si on veut ajouter des remplaçants
 * @param {{arbitre: Number, equipe: Number}} etoiles Qui est l'étoile de l'équipe et qui est l'étoile de l'arbitre.
 * @param {Function[]} handlers Fonctions de la page à appeler quand on clique sur des items
 * @param {Function} handlers.onStarTeam Fonction de toggle à appeler quand on clique sur l'étoile de l'équipe.
 * @param {Function} handlers.onStarArbitre Fonction de toggle à appeler quand on clique sur l'étoile de l'arbitre.
 * @param {Function} handlers.onPresence Fonction de toggle à appeler quand on clique sur le bouton de présence/d'absence.
 * @param {Function} handlers.onSub Fonction à appeler quand on ajoute un interprète comme sub.
 * @returns Liste d'interprètes pour la feuille de match.
 */ 

// Reçoit les interprètes, l'étoile de l'équipe et l'étoile de l'arbitre, et les deux fonctions pour toggle les étoiles
export function interpretesListForMatch(statut, interpretes, remplacants_potentiels, etoiles, handlers) {
    if(!interpretes.length) return;

    const { onStarTeam, onStarArbitre, onPresence, onSub } = handlers;

    return html`
        <div class="w-50 d-flex flex-column gap-3 justify-content-between">
            <div class="list-group">
                ${interpretes.map((i) => interpreteListItemForMatch(i, 
                    statut,
                    {
                        isTeamStar: etoiles.equipe === i.id,
                        isArbitreStar: etoiles.arbitre === i.id,
                    },
                    { onStarTeam, onStarArbitre, onPresence })
                )}
            </div>
            ${statut !== 'termine' ? html`
                <div class="accordion" id="remplacant-${interpretes[0].id_equipe}">
                    <div class="accordion-item">
                        <div class="accordion-header">
                            <button class="accordion-button collapsed" type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#remplacant-${interpretes[0].id_equipe}-1"
                                aria-expanded="false"
                                aria-controls="remplacant-${interpretes[0].id_equipe}-1">

                                <div class="d-flex align-items-center">
                                    <i class="bi bi-plus-lg me-3" aria-hidden="true"></i>
                                    <span class="fw-bold">Ajouter un(e) remplaçant(e)</span>
                                </div>
                            </button>
                        </div>

                        <div id="remplacant-${interpretes[0].id_equipe}-1"
                            class="accordion-collapse collapse"
                            data-bs-parent="#remplacant-${interpretes[0].id_equipe}">

                            <div class="accordion-body">
                                <form @submit=${(e) => {
                                    e.preventDefault();
                                    onSub(e.target.id_interprete.value, interpretes[0].id_equipe);
                                    e.target.reset();
                                }}>
                                    <select class="form-select mb-3" id="interprete" name="id_interprete" required>
                                        <option value="" selected disabled>Sélectionnez...</option>
                                        ${remplacants_potentiels?.map((s) => html`
                                            <option value="${s.id}">${s.prenom} ${s.nom}</option>
                                        `)}
                                    </select>

                                    <button type="submit" class="btn btn-primary">Ajouter à la liste</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}