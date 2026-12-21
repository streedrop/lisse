import { html } from 'lit-html';

import { interpreteListItem } from './interpreteListItem';
import { saisonSection } from '../components/saisonSection';

export function interpretesList(interpretes){
    const parSaison = Object.groupBy(interpretes, (i) => i.equipe.annee_saison);
    const saisons = Object.keys(parSaison).sort().reverse();
    
    return saisons.map((saison) => 
        saisonSection(saison, html`
            <div class="list-group w-50">
                ${parSaison[saison].map((interprete) => interpreteListItem(interprete))}
            </div>
        `)
    )
}
