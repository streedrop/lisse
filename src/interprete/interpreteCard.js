import { html } from 'lit-html';

import logo from '../assets/Logo_LISSE_couleur.png';

export function interpreteCard(interprete){
    const { is_cap, prenom, nom, secondaire } = interprete;

    return html`
            <div class="card" style="width: 18rem;">
                <img class="card-img-top" src=${logo} alt="Logo" style="height: 275px; object-fit: cover;">
                <div class="card-body">
                    <h5 class="card-title">${prenom} ${nom}</h5>
                    <h6 class="card-subtitle mb-2 text-body-secondary">${secondaire ? `Secondaire ${secondaire}` : ""}</h6>
                </div>
            </div>
        `;
}
