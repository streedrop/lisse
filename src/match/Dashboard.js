import { html } from 'lit-html';

import { updateArbitreMatch, updateStatsStaffMatch, updateStatutMatch, updateEtoileMatch, removeEtoileMatch } from './api';
import { interpretesListMatch } from './components/InterpreteListForDashboard';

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

export function matchDashboard(match, interpretes_equipe1, interpretes_equipe2, { staff, etoiles, onChange }) {
    const { id, statut, id_stats, id_arbitre } = match;

    const action = ACTIONS[statut];
    if (!action) return ''; // 'termine': nothing to do

    const onClick = async () => {
        if (action.confirm && !confirm(action.confirm)) return;
        try {
            await updateStatutMatch(id, action.next);
            await onChange();
        } catch (err) {
            console.error(err);
            alert('Impossible de modifier le statut du match.');
        }
    };

    const onStaffUpdate = async (e) => {
        const updateFunc = e.target.name == 'id_arbitre' ? updateArbitreMatch : updateStatsStaffMatch;
        try {
            await updateFunc(id, e.target.value);
            await onChange();
        } catch (err) {
            console.error(err);
            alert('Impossible de modifier le staff du match.');
        }
    }

    // Si l'interprète avait déjà l'étoile, retirer l'étoile, sinon, lui ajouter.
    const toggleEtoile = async (slot, id_interprete, active) => {
        try {
            if (active) await removeEtoileMatch(id, slot);
            else await updateEtoileMatch(id, id_interprete, slot);
            await onChange();
        } catch (err) {
            console.error(err);
            alert("Impossible de modifier l'étoile.");
        }
    };

    // Une fonction qui définira en BD l'étoile (1/2), 
    // Une fonction qui définira en BD l'étoile de l'arbitre,
    // (éventuellement) Fonction(s) pour les présences 
    const handlersFor = (teamSlot) => ({
        onStarTeam: (id_interprete, active) => toggleEtoile(teamSlot, id_interprete, active),
        onStarArbitre: (id_interprete, active) => toggleEtoile('arbitre', id_interprete, active),
    });

    const staffOptions = (selected) => staff?.map((s) => html`
        <option value="${s.id}" ?selected=${s.id == selected}>${s.prenom} ${s.nom}</option>
    `);

    return html`
    <div class="card">
        <div class="card-body">
            <p class="fs-6 lh-1 m-0">je sais vraiment pas où mettre ce bloc-là c'est laid partout mais c'est important</p>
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
                

                <button type="button" class="btn ${action.btnClass} d-flex mx-auto gap-2" @click=${onClick}>
                    <i class="bi bi-${action.icon}" aria-hidden="true"></i>
                    <span>${action.label}</span>
                </button>
            </div>

            <h2>Présences</h2>
            <div class="d-flex">
                
                ${interpretesListMatch(
                    interpretes_equipe1,
                    { equipe: etoiles.equipe1, arbitre: etoiles.arbitre },
                    handlersFor(1)
                )}
                ${interpretesListMatch(
                    interpretes_equipe2,
                    { equipe: etoiles.equipe2, arbitre: etoiles.arbitre },
                    handlersFor(2)
                )}
            </div>
        </div>
    </div>

    `;
}
