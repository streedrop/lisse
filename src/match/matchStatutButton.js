import { html } from 'lit-html';

import { updateStatutMatch } from './api';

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
};

export function matchStatutButton({ id, statut, onChange }) {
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

    return html`
        <button type="button" class="btn ${action.btnClass} d-flex gap-2" @click=${onClick}>
            <i class="bi bi-${action.icon}" aria-hidden="true"></i>
            <span>${action.label}</span>
        </button>
    `;
}
