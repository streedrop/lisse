import { html } from 'lit-html';

import { coachCard } from './coachCard';
import { coachListItem } from './coachListItem';

import { withViewToggle, itemsView } from '../components/viewToggle';
import { saisonSection } from '../components/saisonSection';

export function coachsList(coachs){
    const parSaison = Object.groupBy(coachs, (c) => c.equipe.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();

    return withViewToggle({
        name: 'vue-coachs',
        title: html`<h1>Coachs</h1>`,
        content: (mode) => saisons.map((saison) => 
            saisonSection(saison,
                itemsView({
                    mode,
                    items: parSaison[saison],
                    listItem: coachListItem,
                    cardItem: coachCard,
                })
            )
        )
    });
}
