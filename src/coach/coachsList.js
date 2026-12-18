import { html } from 'lit-html';

import { coachCard } from './coachCard';
import { coachListItem } from './coachListItem';

import { listWithViewToggle } from '../components/listWithViewToggle';

export function coachsList(coachs){
    const parSaison = Object.groupBy(coachs, (c) => c.equipe.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();
    return saisons.map((saison) => html`
        <section class="mb-3">
            <h3>Saison ${saison}</h3>
            ${listWithViewToggle({
                name: `vue-coachs-${saison}`,
                items: parSaison[saison],
                listItem: coachListItem,
                cardItem: coachCard,
            })}
        </section>
        `)
}
