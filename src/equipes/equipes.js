import { html } from 'lit-html';

import { getEquipes } from './api';

import { equipeListItem } from './equipeListItem';
import { equipeCard } from './equipeCard';

import { listWithViewToggle } from '../components/listWithViewToggle';

import { lienMain } from '../main/main';

export const lienEquipes = () => html`
    <a href="#/equipes">Équipes</a>
`;

export async function pageEquipes(){
    const equipes = await getEquipes();

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item active" aria-current="page">Équipes</li>
            </ol>
        </nav>
        
        <h1>Équipes de la LISSE</h1>

        ${listWithViewToggle({
            name: 'vue-equipes',
            items: equipes,
            listItem: equipeListItem,
            cardItem: equipeCard,
        })}

        ${lienMain()}
        `
}
