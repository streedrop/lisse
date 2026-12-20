import { html } from 'lit-html';

import { partition } from '../helpers/array';

import { equipeListItem } from './equipeListItem';
import { equipeCard } from './equipeCard';

import { withViewToggle, itemsView } from '../components/viewToggle';

export function equipesList(equipes){
    const parSaison = Object.groupBy(equipes, (e) => e.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();

    return withViewToggle({
        name: 'vue-equipes',
        content: (mode) => saisons.map((saison) => {
            const [juv, cad] = partition(parSaison[saison], (e) => e.is_juv);

            return html`
            <section class="mb-3">
                <h3>Saison ${saison}</h3>
                <div class="d-flex gap-2 my-4">
                    <div class="col-6">
                        <h4>Cadets</h4>
                        ${itemsView({
                            mode,
                            items: cad,
                            listItem: equipeListItem,
                            cardItem: equipeCard,
                        })}
                    </div>
                    <div class="col-6">
                        <h4>Juvéniles</h4>
                        ${itemsView({
                            mode,
                            items: juv,
                            listItem: equipeListItem,
                            cardItem: equipeCard,
                        })}
                    </div>
                </div>
            </section>
        `
        }),
    });
}
