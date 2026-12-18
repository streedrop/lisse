import { html } from 'lit-html';

import { getCoachs } from './api';

import { coachCard } from './coachCard';
import { coachListItem } from './coachListItem';

import { listWithViewToggle } from '../components/listWithViewToggle';

import { lienMain } from '../main/main';

export const lienCoachs = () => html`
    <a href="#/coachs">Coachs</a>
`;

export async function pageCoachs(){
    const coachs = await getCoachs();

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item active" aria-current="page">Coachs</li>
            </ol>
        </nav>

        <h1>Coachs de la LISSE</h1>

        ${listWithViewToggle({
            name: 'vue-coachs',
            items: coachs,
            listItem: coachListItem,
            cardItem: coachCard,
        })}

        ${lienMain()}
    `;
}
