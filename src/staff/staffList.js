import { html } from 'lit-html';

import { staffCard } from './staffCard';
import { staffListItem } from './staffListItem';

import { withViewToggle, itemsView } from '../components/viewToggle';

import { saisonSection } from '../components/saisonSection';

export function staffList(staff){
    const parSaison = Object.groupBy(staff, (s) => s.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();
    
    return withViewToggle({
        name: 'vue-staff',
        title: html`<h1>Staff</h1>`,
        content: (mode) => saisons.map((saison) => 
            saisonSection(saison, html`
                ${itemsView({
                    mode,
                    items: parSaison[saison],
                    listItem: staffListItem,
                    cardItem: staffCard,
                })}
            `)
        )
    });
}
