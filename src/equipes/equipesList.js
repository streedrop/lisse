import { html } from 'lit-html';

import { equipeListItem } from './equipeListItem';
import { equipeCard } from './equipeCard';

import { withViewToggle, itemsView } from '../components/viewToggle';

export function equipesList(equipes){
    const parSaison = Object.groupBy(equipes, (e) => e.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();

    return withViewToggle({
        name: 'vue-equipes',
        content: (mode) => saisons.map((saison) => html`
            <section class="mb-3">
                <h3>Saison ${saison}</h3>
                ${itemsView({
                    mode,
                    items: parSaison[saison],
                    listItem: equipeListItem,
                    cardItem: equipeCard,
                })}
            </section>
        `),
    });
}
