import { html } from 'lit-html';

import { coachCard } from './coachCard';
import { coachListItem } from './coachListItem';

import { withViewToggle, itemsView } from '../components/viewToggle';

export function coachsList(coachs){
    const parSaison = Object.groupBy(coachs, (c) => c.equipe.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();

    return withViewToggle({
        name: 'vue-coachs',
        content: (mode) => saisons.map((saison) => html`
            <section class="mb-3">
                <h3>Saison ${saison}</h3>
                ${itemsView({
                    mode,
                    items: parSaison[saison],
                    listItem: coachListItem,
                    cardItem: coachCard,
                })}
            </section>
        `),
    });
}
