import { html } from 'lit-html';

import { getStaff } from './api';

import { lienMain } from '../main/main';
import { staffList } from './staffList';

export const lienStaff = (saison) => html`
    <a href="#/staff">Staff</a>
`;

export async function pageStaff(){
    const staff = await getStaff();

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                <li class="breadcrumb-item active" aria-current="page">Staff</li>
            </ol>
        </nav>

        <h1>Staff</h1>

        ${staffList(staff)}

        ${lienMain()}
    `;
}
