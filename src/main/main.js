import { html } from 'lit-html';

import logo from '../assets/Logo_LISSE_couleur.png';

import { lienStaff } from '../staff/staff';
import { lienEcoles } from '../ecoles/ecoles';
import { lienEquipes } from '../equipes/equipes';
import { lienCoachs } from '../coach/coachs';
import { lienInterpretes } from '../interprete/interpretes';
import { lienTournois } from '../tournoi/tournois';
import { lienMatchs } from '../match/matchs';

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
        <li class="list-group-item">${lienMatchs(2027)}</li>
    </ul>
`;
