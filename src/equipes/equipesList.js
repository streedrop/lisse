import { html } from 'lit-html';

import { partition } from '../helpers/array';

import { equipeListItem } from './equipeListItem';
import { equipeCard } from './equipeCard';

import { withViewToggle, itemsView } from '../components/viewToggle';
import { saisonSection } from '../components/saisonSection';

const equipesView = (title, mode, equipes) => html`                    
    <div class="col-6">
        <h4>${title}</h4>
        ${itemsView({
            mode,
            items: equipes,
            listItem: equipeListItem,
            cardItem: equipeCard,
        })}
    </div>
`

export function equipesList(equipes){
    const parSaison = Object.groupBy(equipes, (e) => e.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();

    return withViewToggle({
        name: 'vue-equipes',
        title: html`<h1>Équipes</h1>`,
        content: (mode) => saisons.map((saison) => {
            const [juv, cad] = partition(parSaison[saison], (e) => e.is_juv);

            return saisonSection(saison, html`
                <div class="d-flex gap-2 my-4">
                    ${equipesView('Cadets', mode, cad)}
                    ${equipesView('Juvéniles', mode, juv)}
                </div>
            `)
        })
    });
}
