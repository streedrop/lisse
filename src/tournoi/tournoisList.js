import { html } from 'lit-html';

import { tournoiListItem } from './tournoiListItem';
import { tournoiCard } from './tournoiCard';

import { withViewToggle, itemsView } from '../components/viewToggle';
import { saisonSection } from '../components/saisonSection';

export function tournoisList(tournois){
    const parSaison = Object.groupBy(tournois, (t) => t.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();

    return withViewToggle({
        name: 'vue-tournois',
        title: html`<h1>Tournois</h1>`,
        content: (mode) => saisons.map((saison) => 
            saisonSection(saison, html`
                ${itemsView({
                    mode,
                    items: parSaison[saison],
                    listItem: tournoiListItem,
                    cardItem: tournoiCard,
                })}
            `)
        )
    });
}
