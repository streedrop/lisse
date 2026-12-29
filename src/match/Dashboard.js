import { html } from 'lit-html';

import { updateArbitreMatch, updateStatsStaffMatch, updateStatutMatch, updateEtoileMatch, removeEtoileMatch, setPresent, setAbsent, addRemplacement, removeRemplacement } from './api';
import { interpretesListForMatch } from './components/InterpreteListForDashboard';

import { notifyError } from '../components/toastNotification.js';

const ACTIONS = {
    planifie: {
        next: 'en_cours',
        btnClass: 'btn-danger',
        icon: 'record-circle',
        label: 'Démarrer le match',
    },
    en_cours: {
        next: 'termine',
        btnClass: 'btn-success',
        icon: 'check-circle',
        label: 'Terminer le match',
        confirm: 'Terminer ce match ?',
    },
    termine: {
        next: 'en_cours',
        btnClass: 'btn-danger',
        icon: 'arrow-clockwise',
        label: 'Réouvrir le match',
    },
};

export function matchDashboard(match, interpretes, remplacements_potentiels, staff, etoiles, presences, handlers) {
    const { id, statut, id_stats, id_arbitre } = match;
    const { interpretes_equipe1, interpretes_equipe2 } = interpretes;
    const { remplacants_potentiels_1, remplacants_potentiels_2 } = remplacements_potentiels;
    const { onMatchChange, onPresenceChange, onSubChange } = handlers;

    const action = ACTIONS[statut];
    if (!action) return ''; // 'termine': nothing to do

    // Changement de statut: Bouton "Démarrer le match", "Terminer le match" ou "Réouvrir le match"
    const onStatusChange = async () => {
        if (action.confirm && !confirm(action.confirm)) return;
        try {
            await updateStatutMatch(id, action.next);
            await onMatchChange();
        } catch (err) {
            notifyError('Impossible de modifier le statut du match.', err);
        }
    };

    // Staff update: Changement d'arbitre ou de personne aux stats
    const onStaffUpdate = async (e) => {
        const updateFunc = e.target.name == 'id_arbitre' ? updateArbitreMatch : updateStatsStaffMatch;
        try {
            await updateFunc(id, e.target.value);
            await onMatchChange();
        } catch (err) {
            notifyError('Impossible de modifier le staff du match.', err);
        }
    }

    // Si l'interprète avait déjà l'étoile, retirer l'étoile, sinon, lui ajouter.
    const toggleEtoile = async (slot, id_interprete, active) => {
        try {
            if (active) await removeEtoileMatch(id, slot);
            else await updateEtoileMatch(id, id_interprete, slot);
            await onMatchChange();
        } catch (err) {
            notifyError("Impossible de modifier l'étoile.", err);
        }
    };

    // Si l'interprète était présent, il devient absent, sinon, il devient présent.
    const togglePresence = async (id_interprete, is_present, is_sub, teamSlot) => {
        try {
            // Si on met sub absent, retirer de la table remplacement et re-fetch les interprètes.
            if(is_sub) {
                const removed = await removeRemplacement(id, id_interprete);
                await onSubChange(teamSlot, removed.interprete);
            }
            // Si on met interprète présent/absent, c'est dans la table presence que ça se passe.
            else {
                if (is_present) await setAbsent(id, id_interprete);
                else await setPresent(id, id_interprete);
                await onPresenceChange(id_interprete, is_present);
            }
        } catch (err) {
            notifyError("Impossible de modifier la présence.", err);
        }
    }

    // Ajout d'un interprète aux remplaçants de son équipe.
    const addSub = async (id_interprete, id_equipe, teamSlot) => {
        try {
            await addRemplacement(id, id_interprete, id_equipe);
            await onSubChange(teamSlot);
        } catch (err) {
            notifyError("Impossible d'ajouter le remplaçant.", err);
        }
    }

    // Une fonction qui définira en BD l'étoile (1 ou 2), 
    // Une fonction qui définira en BD l'étoile de l'arbitre,
    // Une fonction qui change l'état de présence d'un interprète
    // Une fonction qui ajoute un sub au match
    const handlersFor = (teamSlot) => ({
        onStarTeam: (id_interprete, active) => toggleEtoile(teamSlot, id_interprete, active),
        onStarArbitre: (id_interprete, active) => toggleEtoile('arbitre', id_interprete, active),
        onPresence: (id_interprete, is_present, is_sub) => togglePresence(id_interprete, is_present, is_sub, teamSlot),
        onSub: (id_interprete, id_equipe) => addSub(id_interprete, id_equipe, teamSlot)
    });

    const staffOptions = (selected) => staff?.map((s) => html`
        <option value="${s.id}" ?selected=${s.id == selected}>${s.prenom} ${s.nom}</option>
    `);

    const withPresence = (interpretes) => interpretes.map((i) => ({ ...i, is_present: presences.has(i.id) }));

    return html`
    <div class="card mb-3">
        <div class="card-body">
            <h3 class="card-title">Feuille de match - Section staff</h3>

            <div class="w-25 mb-3">
                <div class="my-3 d-flex flex-column gap-3">
                    <div class="row">
                        <label class="col-3 col-form-label" for="arbitre">Arbitre</label>
                        <div class="col-9">
                            <select class="form-select" id="arbitre" name="id_arbitre" required @change=${onStaffUpdate}>
                                <option value="" ?selected=${!id_arbitre} disabled>Sélectionnez...</option>
                                ${staffOptions(id_arbitre)}
                            </select>
                        </div>
                    </div>
                    <div class="row">
                        <label class="col-3 col-form-label" for="stats">Stats</label>
                        <div class="col-9">
                            <select class="form-select" id="stats" name="id_stats" required @change=${onStaffUpdate}>
                                <option value="" ?selected=${!id_stats} disabled>Sélectionnez...</option>
                                ${staffOptions(id_stats)}
                            </select>
                        </div>
                    </div>
                </div>
                

                <button type="button" class="btn ${action.btnClass} d-flex mx-auto gap-2" @click=${onStatusChange}>
                    <i class="bi bi-${action.icon}" aria-hidden="true"></i>
                    <span>${action.label}</span>
                </button>
            </div>

            <h2>Présences</h2>
            <div class="d-flex gap-2">
                ${interpretesListForMatch(
                    statut,
                    withPresence(interpretes_equipe1),
                    remplacants_potentiels_1,
                    { equipe: etoiles.equipe1, arbitre: etoiles.arbitre },
                    handlersFor(1),
                )}
                ${interpretesListForMatch(
                    statut,
                    withPresence(interpretes_equipe2),
                    remplacants_potentiels_2,
                    { equipe: etoiles.equipe2, arbitre: etoiles.arbitre },
                    handlersFor(2)
                )}
            </div>
        </div>
    </div>

    `;
}
