import { html } from 'lit-html';

import { tournoiListItem } from './tournoiListItem';
import { tournoiCard } from './tournoiCard';

import { listWithViewToggle } from '../components/listWithViewToggle';

export function tournoisList(tournois){
    const parSaison = Object.groupBy(tournois, (t) => t.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();
    return saisons.map((saison) => html`
        <section class="mb-3">
            <h3>Saison ${saison}</h3>
            ${listWithViewToggle({
                name: `vue-tournois-${saison}`,
                items: parSaison[saison],
                listItem: tournoiListItem,
                cardItem: tournoiCard,
            })}
        </section>
        `)
}
