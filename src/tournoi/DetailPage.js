import { html, render } from 'lit-html';

import './styles/tournoi.css'

import { breadcrumb } from '../components/breadcrumb';

import { getTournoi } from './api';

import { formatDate } from '../helpers/date';
import { partition } from '../helpers/array';

import { getMatchsParTournoi } from '../match/api';
import { matchForm } from '../match/Form';

import { isAdmin } from '../security/role';
import { adminOnly } from '../components/roleOnly';
import { plateau } from './components/Plateau';

export async function pageTournoi({ id }){
    const { annee_saison, numero, date, ecole_hote } = await getTournoi(id);

    const matchContainer = document.createElement('div');

    matchContainer.style.display = 'contents';

    const refreshableMatchList = (matchs) => {
        const [pVide, avecPlateau] = partition(matchs, (m) => !m.plateau);
        const [p1, p2] = partition(avecPlateau, (m) => m.plateau == 1);
        return html`
            <div class="d-flex gap-2 my-4 flex-wrap">
                ${plateau(1, p1, refresh)}

                ${plateau(2, p2, refresh)}

                ${plateau(null, pVide, refresh)}
            </div>
        `;
    };

    const refresh = async () => {
        const matchs = await getMatchsParTournoi(id);
        render(refreshableMatchList(matchs), matchContainer);
    };

    const form = isAdmin() ? await matchForm(id, annee_saison, refresh) : null;

    await refresh();

    return html`
        ${breadcrumb(['tournois'], `Tournoi ${numero} (${annee_saison})`)}

        <h1 class="krona">TOURNOI ${numero}</h1>
        <div>
            <p>${formatDate(date)}</p>
            <p>${ecole_hote?.nom}</p>
            ${adminOnly(html`
                <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#matchForm">
                    Ajouter un match
                </button>
            `)}
        </div>

        ${form}

        ${matchContainer}
    `;
}
