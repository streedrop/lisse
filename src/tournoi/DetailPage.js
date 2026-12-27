import { html, render } from 'lit-html';

import './styles/tournoi.css'

import { breadcrumb } from '../components/breadcrumb';

import { getTournoi } from './api';

import { formatDate } from '../helpers/date';
import { partition } from '../helpers/array';

import { getMatchsParTournoi } from '../match/api';
import { matchListItem } from '../match/ListItem';
import { matchForm } from '../match/Form';

import { isAdmin } from '../security/role';
import { adminOnly } from '../components/roleOnly';

function plateau(numero, matchs) {
    // Aucun match ? Si admin, affiche seulement si plateau 1 ou 2.
    if (!matchs.length && (!isAdmin() || !numero)) return;
    return html`
        <div class="col-8">
            <div class="list-group rounded-0">
                <div class="list-group-item d-flex p-0 border-black">
                    <span class="col-2 p-2 text-center text-black fw-bold border-end border-black horaire-gris krona">HEURE</span>
                    <span class="col-8 py-2 text-center text-black fw-bold border-end border-black krona plateau-${numero ?? 'inconnu'}">PLATEAU ${numero ?? 'INCONNU'}</span>
                    <span class="col-2 py-2 p-3 text-center text-black fw-bold horaire-gris krona">STATUT</span>
                </div>
                ${matchs.map((match) => matchListItem(match))}
                ${numero && adminOnly(
                    html`
                        <div role="button" tabindex="0" class="list-group-item list-group-item-action d-flex p-0 border-black match" data-bs-toggle="modal" data-bs-target="#matchForm" data-plateau="${numero}">
                            <span class="col-12 text-center p-2 text-black fw-bold horaire-gris roboto">Ajouter un match...</span>
                        </div>
                    `
                )}
            </div>
        </div>
    `
}

export async function pageTournoi({ id }){
    const { annee_saison, numero, date, ecole_hote } = await getTournoi(id);

    const matchContainer = document.createElement('div');

    matchContainer.style.display = 'contents';

    const refreshableMatchList = (matchs) => {
        const [pVide, avecPlateau] = partition(matchs, (m) => !m.plateau);
        const [p1, p2] = partition(avecPlateau, (m) => m.plateau == 1);
        return html`
            <div class="d-flex gap-2 my-4 flex-wrap">
                ${plateau(1, p1)}

                ${plateau(2, p2)}

                ${plateau(null, pVide)}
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
