import { html } from 'lit-html';

import { breadcrumb } from '../components/breadcrumb';

import { getStaff } from './api';

import { staffList } from './staffList';

export const lienStaff = (saison) => html`
    <a href="#/staff">Staff</a>
`;

export async function pageStaff(saison){
    const staff = await getStaff(saison);

    return html`
        ${breadcrumb([], 'staff')}

        ${staffList(staff)}
    `;
}
