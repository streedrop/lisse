import { html, render } from 'lit-html';

import './styles/tournoi.css'

import { breadcrumb } from '../components/breadcrumb';

import { getTournoi } from './api';

import { formatDate } from '../helpers/date';
import { partition } from '../helpers/array';

import { getMatchsParTournoi } from '../match/api';
import { matchListItem } from '../match/matchListItem';
import { matchForm } from '../match/matchForm';

import { isStaff } from '../security/role';
import { staffOnly } from '../components/staffOnly';

export async function pageTournoi(id){
    const { annee_saison, numero, date, ecole_hote } = await getTournoi(id);

    const matchContainer = document.createElement('div');

    const refreshableMatchList = (matchs) => {
        const [pVide, avecPlateau] = partition(matchs, (m) => !m.plateau);
        const [p1, p2] = partition(avecPlateau, (m) => m.plateau == 1);
        return html`
            <div class="d-flex gap-2 my-4 flex-wrap">
                <div class="col-8">
                    <div class="list-group rounded-0">
                        <div class="list-group-item d-flex p-0 border-black">
                            <span class="col-2 p-2 text-center text-black fw-bold border-end border-black horaire-gris krona">HEURE</span>
                            <span class="col-8 py-2 text-center text-black fw-bold border-end border-black plateau-1 krona">PLATEAU 1</span>
                            <span class="col-2 py-2 p-3 text-center text-black fw-bold horaire-gris krona">STATUT</span>
                        </div>
                        ${p1.map((match) => matchListItem(match))}
                    </div>
                </div>
                <div class="col-8">
                    <div class="list-group rounded-0">
                        <div class="list-group-item d-flex p-0 border-black">
                            <span class="col-2 p-2 text-center text-black fw-bold border-end border-black horaire-gris krona">HEURE</span>
                            <span class="col-8 py-2 text-center text-black fw-bold border-end border-black plateau-2 krona">PLATEAU 2</span>
                            <span class="col-2 py-2 p-3 text-center text-black fw-bold horaire-gris krona">STATUT</span>
                        </div>
                        ${p2.map((match) => matchListItem(match))}
                    </div>
                </div>
            </div>
            ${pVide.length ?
                html`
                <h2>Matchs sans plateau</h2>
                <div class="list-group w-50">
                    ${pVide.map((match) => matchListItem(match))}
                </div>
                ` : ''
            }
        `;
    };

    const refresh = async () => {
        const matchs = await getMatchsParTournoi(id);
        render(refreshableMatchList(matchs), matchContainer);
    };

    const form = isStaff() ? await matchForm(id, annee_saison, refresh) : null;

    await refresh();

    return html`
        ${breadcrumb(['tournois'], `Tournoi ${numero} (${annee_saison})`)}

        <h1 class="krona">TOURNOI ${numero}</h1>
        <p>${formatDate(date)}</p>
        <p>${ecole_hote?.nom}</p>

        ${staffOnly(html`
            <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#matchForm">
                Ajouter un match
            </button>
        `)}

        ${form}

        ${matchContainer}
    `;
}
