import { html } from 'lit-html';

import { staffCard } from './staffCard';
import { staffListItem } from './staffListItem';

import { withViewToggle, itemsView } from '../components/viewToggle';

export function staffList(staff){
    const parSaison = Object.groupBy(staff, (s) => s.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();
    
    return withViewToggle({
        name: 'vue-staff',
        content: (mode) => saisons.map((saison) => html`
            <section class="mb-3">
                <h3>Saison ${saison}</h3>
                ${itemsView({
                    mode,
                    items: parSaison[saison],
                    listItem: staffListItem,
                    cardItem: staffCard,
                })}
            </section>
        `),
    });
}
