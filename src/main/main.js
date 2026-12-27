import { html } from 'lit-html';

import { breadcrumb } from '../components/breadcrumb';

import logo from '../assets/Logo_LISSE_couleur.png';

import { lienStaff } from '../staff/ListPage';
import { lienEcoles } from '../ecoles/ListPage';
import { lienEquipes } from '../equipes/ListPage';
import { lienCoachs } from '../coach/ListPage';
import { lienInterpretes } from '../interprete/ListPage';
import { lienTournois } from '../tournoi/ListPage';

export const lienMain = () => html`
    <a href="#/">Retourner à l'accueil</a>
`;

export const pageMain = () => html`
    ${breadcrumb()}

    <img src=${logo} alt="Logo" class="align-self-start" style="height: 200px; object-fit: contain;">
    
    <h1>Répertoire LISSE</h1>
    <ul class="list-group">
        <li class="list-group-item">${lienStaff()}</li>
        <li class="list-group-item">${lienEcoles()}</li>
    </ul>
    <h2>Saison 2027</h2>
    <ul class="list-group">
        <li class="list-group-item">${lienEquipes(2027)}</li>
        <li class="list-group-item">${lienCoachs(2027)}</li>
        <li class="list-group-item">${lienInterpretes(2027)}</li>
        <li class="list-group-item">${lienTournois(2027)}</li>
    </ul>
`;
