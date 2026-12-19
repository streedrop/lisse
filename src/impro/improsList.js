import { html } from "lit-html";

import { improListItem } from "./improListItem";

function resolveImproWinner({ point_equipe1: p1, point_equipe2: p2 }, equipe1, equipe2) {
    if (!p1 && !p2) return 'Aucun point';

    const gagnant = p1 && p2 ? `${equipe1} & ${equipe2}` : p1 ? equipe1 : equipe2;

    return `Remportée par ${gagnant}`;
}

export function improsList(impros, equipe1, equipe2){

    return html`
        <h2>Impros</h2>
        <div class="d-flex flex-column gap-2 w-75">
            ${impros.map((impro) => improListItem(impro, resolveImproWinner(impro, equipe1, equipe2)))}
        </div>
    `
}
