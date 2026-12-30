import { html } from 'lit-html';

import '../styles/tournoi.css'

import { getHourInt } from '../../helpers/date';

import { matchListItem } from '../../match/ListItem';

import { isAdmin } from '../../security/role';

import { adminOnly } from '../../components/roleOnly'

const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, null]

function addMatchButton(numero, heure){
    const hourString = `${heure} H À ${heure + 1} H`
    return html`
        <div role="button" tabindex="0" class="list-group-item list-group-item-action d-flex p-0 border-black match" data-bs-toggle="modal" data-bs-target="#matchForm" data-plateau="${numero}" data-heure="${heure}">
            <span class="col-2 text-center p-2 text-black fw-bold border-end border-black horaire-gris roboto">${hourString}</span>    
            <span class="col text-center p-2 text-black fw-bold border-end border-black horaire-gris roboto">Ajouter un match...</span>
            <span class="col-2 text-center py-2 px-3 horaire-blanc ${adminOnly("border-end border-black")}"></span>
            ${adminOnly(html`<span class="col-2 text-center py-2 px-3 horaire-blanc"></span>`)}
        </div>
    `
}

function noMatch(heure){
    const hourString = `${heure} H À ${heure + 1} H`
    return html`
        <div class="list-group-item d-flex p-0 border-black">
            <span class="col-2 text-center p-2 text-black fw-bold border-end border-black horaire-gris roboto">${hourString}</span>    
            <span class="col text-center p-2 text-black fw-bold border-end border-black horaire-gris krona">${heure == 12 ? 'LUNCH' : 'PAS DE MATCH PLANIFIÉ'}</span>
            <span class="col-2 text-center py-2 px-3 horaire-blanc ${adminOnly("border-end border-black")}"></span>
            ${adminOnly(html`<span class="col-2 text-center py-2 px-3 horaire-blanc"></span>`)}
        </div>
    `
} 

export function plateau(numero, matchs, onChange) {
    // Aucun match ? Si admin, affiche seulement si plateau 1 ou 2. N'affiche pas le plateau indéterminé s'il n'y a pas de match avec plateau indéterminé.
    if (!matchs.length && (!isAdmin() || !numero)) return;

    const parHeure = Object.groupBy(matchs, (m) => getHourInt(m.heure_debut))

    return html`
        <div class="${isAdmin() ? 'col-10' : 'col-8'}">
            <div class="list-group rounded-0">
                <div class="list-group-item d-flex p-0 border-black">
                    <span class="col-2 p-2 text-center text-black fw-bold border-end border-black horaire-gris krona">HEURE</span>
                    <span class="col py-2 text-center text-black fw-bold border-end border-black krona plateau-${numero ?? 'inconnu'}">PLATEAU ${numero ?? 'INCONNU'}</span>
                    <span class="col-2 py-2 p-3 text-center text-black fw-bold ${adminOnly("border-end border-black")} horaire-gris krona">STATUT</span>
                    ${adminOnly(html`<span class="col-2 py-2 p-3 text-center text-black fw-bold horaire-gris krona">ACTIONS</span>`)}
                </div>
                ${HOURS.map((h) => {
                    //Afficher les matchs en ordre d'heure
                    if(parHeure[h])
                        return parHeure[h]?.map((match) => matchListItem(match, onChange))
                    
                    // Si c'est le plateau sans match, n'affiche pas de rangée vide pour n'importe quelle heure
                    // S'il n'y a pas de matchs sans heure pour ce plateau, n'affiche pas la rangée pour l'heure "null"
                    if(!numero || h == null)
                        return;
                
                    // Si admin, affiche le bouton pour ajouter un match
                    if(isAdmin())
                        return addMatchButton(numero, h);

                    // Si pas de match, afficher la rangée "Pas de match planifié" ou "Lunch" si 12h
                    return noMatch(h);
                }
                )}
            </div>
        </div>
    `
}