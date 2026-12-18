import { html } from 'lit-html';

import { tournoiListItem } from './tournoiListItem';
import { tournoiCard } from './tournoiCard';

import { withViewToggle, itemsView } from '../components/viewToggle';

export function tournoisList(tournois){
    const parSaison = Object.groupBy(tournois, (t) => t.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();

    return withViewToggle({
        name: 'vue-tournois',
        content: (mode) => saisons.map((saison) => html`
            <section class="mb-3">
                <h3>Saison ${saison}</h3>
                ${itemsView({
                    mode,
                    items: parSaison[saison],
                    listItem: tournoiListItem,
                    cardItem: tournoiCard,
                })}
            </section>
        `),
    });
}
