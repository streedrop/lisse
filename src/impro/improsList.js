import { html } from "lit-html";

import { improListItem } from "./improListItem";

import { improForm } from '../impro/improForm';
import { adminOnly } from "../components/adminOnly";

function resolveImproWinner({ point_equipe1: p1, point_equipe2: p2 }, equipe1, equipe2) {
    if (!p1 && !p2) return 'Aucun point';
    if (p1 && p2) return 'Point aux deux équipes !'

    const gagnant = p1 ? equipe1 : equipe2;

    return `Point:  ${gagnant} !`;
}

export function improsList(impros, equipe1, equipe2, id_match, onChange){

    return html`
        <h2>Impros</h2>
        <div class="d-flex flex-column gap-2 w-75">
            ${impros.map((impro) => improListItem(impro, resolveImproWinner(impro, equipe1, equipe2), onChange))}
        </div>

        ${adminOnly(improForm(equipe1, equipe2, id_match, impros.length + 1, onChange))}
    `
}
