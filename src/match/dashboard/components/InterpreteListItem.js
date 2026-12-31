import { html } from 'lit-html';
import './etoile.css';

/**
 * Bouton d'étoile à afficher dans la section de feuille de match.
 * 
 * @param {boolean} active Si l'interprète est l'étoile, on veut que l'étoile soit remplie.
 * @param {boolean} disabled Si on ne veut pas pouvoir interagir avec l'étoile.
 * @param {boolean} hidden Si l'interprète a l'autre étoile, on veut que celle-ci ne marche pas et ne soit pas visible.
 * @param {Function} onClick Fonction à appeler si on clique sur l'étoile.
 * @param {boolean} arbitre Si c'est l'étoile de l'arbitre, ajouter un A dans l'étoile.
 * @returns Petite étoile cliquable pour feuille de match.
 */ 
function starButton ({ active, disabled, hidden, onClick, arbitre = false }) {
    // Ainsi, l'étoile de l'équipe s'alignera horizontalement avec les autres étoiles lorsque le match sera fini.
    if(hidden && disabled && arbitre) return;
    return html`
        <span class="position-relative d-inline-block 
            ${active ? 'star-active' : 'star'}
            ${disabled ? 'star-disabled' : 'star-hover'}
            ${hidden ? 'star-hidden' : 'star'}
            " 
            @click=${hidden || disabled ? null : onClick}>
            <i class="bi bi-star fs-3" aria-hidden="true"></i>
            <i class="bi bi-star-fill text-warning fs-3 position-absolute top-0 start-0 star-fill" aria-hidden="true"></i>
            ${arbitre ? html`
                <span class="star-letter position-absolute top-50 start-50 translate-middle fw-bold"
                    style="font-size: .6rem; margin-top: 1px;" aria-hidden="true">A</span>` : ''}
        </span>
    `;
} 

/**
 * Bouton de présence / d'absence à afficher dans la section de feuille de match.
 * 
 * @param {boolean} is_present Si l'interprète est présent, on veut afficher "Présent", "Absent" sinon.
 * @param {Function} onClick Fonction à appeler si on clique sur le bouton.
 * @returns Bouton html rouge ou vert selon la présence de l'interprète au match.
 */ 
function presenceButton ({ is_present, disabled, onClick }) {
    if(is_present) {
        return html`
            <button type="button" ?disabled=${disabled} class="btn btn-success btn-sm d-flex gap-2" @click=${onClick}>
                <i class="bi bi-person-check" aria-hidden="true"></i><span>Présent(e)</span>
            </button>
        `
    }

    return html`
        <button type="button" ?disabled=${disabled} class="btn btn-danger btn-sm d-flex gap-2" @click=${onClick}>
            <i class="bi bi-person-x" aria-hidden="true"></i><span>Absent(e)</span>
        </button>
    `
} 

/**
 * ListItem d'un interprète dans la feuille de match. Isolé de InterpreteListItem car contient beaucoup + de fonctionnalités
 * 
 * @param {Object} interprete Informations de l'interprète pour les afficher dans la rangée.
 * @param {'planifie' | 'en_cours' | 'termine'} statut Statut d'un match afin de savoir quelles actions afficher.
 * @param {Boolean} isTeamStar Si l'interprète est l'étoile de l'équipe, on passera cette information dans le component de l'étoile.
 * @param {Boolean} isArbitreStar Si l'interprète est l'étoile de l'équipe, on passera cette information dans le component de l'étoile.
 * @param {Function} onStarTeam Fonction de toggle à appeler quand on clique sur l'étoile de l'équipe.
 * @param {Function} onStarArbitre Fonction de toggle à appeler quand on clique sur l'étoile de l'arbitre.
 * @param {Function} onPresence Fonction de toggle à appeler quand on clique sur le bouton de présence/d'absence.
 * @returns Item de liste d'un interprète pour la feuille de match.
 */ 
// Interprète, si l'interprète est l'étoile de l'équipe, si l'interprète est l'étoile de l'arbitre, toggle étoile équipe, toggle étoile arbitre
export function interpreteListItemForMatch(interprete, statut, { isTeamStar, isArbitreStar }, { onStarTeam, onStarArbitre, onPresence }) {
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
                        disabled: statut !== 'en_cours',
                        hidden: isArbitreStar || statut !== 'en_cours' && !isTeamStar,
                        onClick: () => onStarTeam(id, isTeamStar),
                    })}
                    ${starButton({
                        active: isArbitreStar,
                        disabled: statut !== 'en_cours',
                        hidden: isTeamStar || statut !== 'en_cours' && !isArbitreStar,
                        onClick: () => onStarArbitre(id, isArbitreStar),
                        arbitre: true,
                    })}
                    <!-- Un sub n'est pas ajouté aux présences car si il est sub, il est présent au match. Le mettre absent = le retirer des subs. -->
                    ${presenceButton({
                        is_present: is_present || is_sub,
                        disabled: statut === 'termine',
                        onClick: () => onPresence(id, is_present, is_sub)
                    })}
                </div>
            </div>
        </div>
    `;
}
