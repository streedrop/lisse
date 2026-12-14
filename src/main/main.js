import { html } from 'lit-html';

import { lienEcoles } from '../ecoles/ecoles';

export const pageMain = () => html`
    <h1>Gestionnaire LISSE</h1>
    ${lienEcoles()}
`;
