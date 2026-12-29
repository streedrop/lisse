import { html } from 'lit-html';
import './etoile.css';

/**
 * Bouton d'étoile à afficher dans la section de feuille de match.
 * 
 * @param {boolean} active Si le joueur est l'étoile, on veut que l'étoile soit remplie.
 * @param {boolean} disabled Si le joueur a l'autre étoile, on veut que celle-ci ne marche pas.
 * @param {Function} onClick Fonction à appeler si on clique sur l'étoile.
 * @param {boolean} arbitre Si c'est l'étoile de l'arbitre, ajouter un A dans l'étoile.
 * @returns Petite étoile cliquable pour feuille de match.
 */ 
const starButton = ({ active, disabled, onClick, arbitre = false }) => html`
    <span class="position-relative d-inline-block ${active ? 'star-active' : 'star-hover'} ${disabled ? 'star-disabled' : 'star'}" @click=${disabled ? null : onClick}>
        <i class="bi bi-star fs-3" aria-hidden="true"></i>
        <i class="bi bi-star-fill text-warning fs-3 position-absolute top-0 start-0 star-fill" aria-hidden="true"></i>
        ${arbitre ? html`
            <span class="star-letter position-absolute top-50 start-50 translate-middle fw-bold"
                style="font-size: .6rem; margin-top: 1px;" aria-hidden="true">A</span>` : ''}
    </span>
`;

function presenceButton ({ is_present, onClick }) {
    if(is_present) {
        return html`
            <button type="button" class="btn btn-success btn-sm d-flex gap-2" @click=${onClick}>
                <i class="bi bi-person-check" aria-hidden="true"></i><span>Présent(e)</span>
            </button>
        `
    }

    return html`
        <button type="button" class="btn btn-danger btn-sm d-flex gap-2" @click=${onClick}>
            <i class="bi bi-person-x" aria-hidden="true"></i><span>Absent(e)</span>
        </button>
    `
} 

/**
 * ListItem d'un interprète dans la feuille de match. Isolé de InterpreteListItem car contient beaucoup + de fonctionnalités
 * 
 * @param {*} interprete Informations de l'interprète pour les afficher dans la rangée.
 * @param {boolean} isTeamStar Si l'interprète est l'étoile de l'équipe, on passera cette information dans le component de l'étoile.
 * @param {boolean} isArbitreStar Si l'interprète est l'étoile de l'équipe, on passera cette information dans le component de l'étoile.
 * @param {Function} onStarTeam Fonction de toggle à appeler quand on clique sur l'étoile de l'équipe.
 * @param {Function} onStarArbitre Fonction de toggle à appeler quand on clique sur l'étoile de l'arbitre.
 * @returns Petite étoile cliquable pour feuille de match.
 */ 
// Interprète, si l'interprète est l'étoile de l'équipe, si l'interprète est l'étoile de l'arbitre, toggle étoile équipe, toggle étoile arbitre
function presenceItem(interprete, { isTeamStar, isArbitreStar, onStarTeam, onStarArbitre, onPresence }) {
    const { id, is_cap, prenom, nom, numero, is_present, is_sub } = interprete;

    return html`
        <div class="list-group-item">
            <div class="row align-items-center">
                <div class="col-8">
                    <div class="row">
                        <span class="col-2 text-center">${is_cap ? '(C)' : is_sub ? '(S)' : ''}</span>
                        <div class="col-10 d-flex gap-3">
                            <span class="fw-bold">${prenom} ${nom}</span>
                            <span class="text-secondary">${numero ? `#${numero}` : ''}</span>
                        </div>
                    </div>
                </div>
                <div class="col-4 d-flex gap-3 justify-content-end align-items-center">
                    ${starButton({
                        active: isTeamStar,
                        disabled: isArbitreStar,
                        onClick: () => onStarTeam(id, isTeamStar),
                    })}
                    ${starButton({
                        active: isArbitreStar,
                        disabled: isTeamStar,
                        onClick: () => onStarArbitre(id, isArbitreStar),
                        arbitre: true,
                    })}
                    <!-- Un sub n'est pas ajouté aux présences car si il est sub, il est présent au match. Le mettre absent = le retirer des subs. -->
                    ${presenceButton({
                        is_present: is_present || is_sub,
                        onClick: () => onPresence(id, is_present, is_sub)
                    })}
                </div>
            </div>
        </div>
    `;
}

// Reçoit les interprètes, l'étoile de l'équipe et l'étoile de l'arbitre, et les deux fonctions pour toggle les étoiles
export function interpretesListMatch(interpretes, remplacants_potentiels, etoiles, { onStarTeam, onStarArbitre, onPresence, onSub }) {
    return html`
        <div class="w-50">
            <div class="list-group">
                ${interpretes.map((i) => presenceItem(i, {
                    isTeamStar: etoiles.equipe === i.id,
                    isArbitreStar: etoiles.arbitre === i.id,
                    onStarTeam,
                    onStarArbitre,
                    onPresence
                }))}
            </div>
            <div class="accordion mt-3" id="remplacant-${interpretes[0].id_equipe}">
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
        </div>
    `;
}