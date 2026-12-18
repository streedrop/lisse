import { html } from 'lit-html';

import { interpreteListItem } from './interpreteListItem';

export function interpretesList(interpretes){
    const parSaison = Object.groupBy(interpretes, (i) => i.equipe.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();
    
    return saisons.map((saison) => html`
        <section class="mb-3">
            <h3>Saison ${saison}</h2>
            <div class="list-group w-50">
                ${parSaison[saison].map((interprete) => interpreteListItem(interprete))}
            </div>
        </section>
        `)
}
