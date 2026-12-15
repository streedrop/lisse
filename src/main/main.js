import { html } from 'lit-html';

import logo from '../assets/Logo_LISSE_couleur.png';

import { lienEcoles } from '../ecoles/ecoles';
import { lienEquipes } from '../equipes/equipes';
import { lienCoachs } from '../coach/coachs';
import { lienInterpretes } from '../interprete/interpretes';

export const lienMain = () => html`
    <a href="#/">Retourner à l'accueil</a>
`;

export const pageMain = () => html`
    <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
            <li class="breadcrumb-item active" aria-current="page">Accueil</li>
        </ol>
    </nav>

    <img src=${logo} alt="Logo" style="height: 200px; object-fit: contain;">
    
    <h1>Gestionnaire LISSE</h1>
    <ul class="list-group">
        <li class="list-group-item">${lienEcoles()}</li>
        <li class="list-group-item">${lienEquipes()}</li>
        <li class="list-group-item">${lienCoachs()}</li>
        <li class="list-group-item">${lienInterpretes()}</li>
    </ul>
`;
