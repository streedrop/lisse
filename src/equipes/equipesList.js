import { html } from 'lit-html';

import { equipeListItem } from './equipeListItem';
import { equipeCard } from './equipeCard';

import { listWithViewToggle } from '../components/listWithViewToggle';


export function equipesList(equipes){
    const parSaison = Object.groupBy(equipes, (e) => e.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();
    return saisons.map((saison) => html`
        <section class="mb-3">
            <h3>Saison ${saison}</h3>
            ${listWithViewToggle({
                name: `vue-equipes-${saison}`,
                items: parSaison[saison],
                listItem: equipeListItem,
                cardItem: equipeCard,
            })}
        </section>
        `)
}
