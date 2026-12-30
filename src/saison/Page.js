import { html } from 'lit-html';

import './styles/saison.css'

import { breadcrumb } from '../components/breadcrumb';
import { partition } from '../helpers/array';
import { getScoresParSaison } from './api';
import { getEquipesParSaison } from '../equipes/api';
import { classement } from './Classement';

export async function pageSaison ({ saison }){
    const scores = await getScoresParSaison(saison);
    const equipes = await getEquipesParSaison(saison);

    const [scores_juv, scores_cad] = partition(scores, (m) => equipes.find((e) => e.id === m.id_equipe1).is_juv);
    const [equipes_juv, equipes_cad] = partition(equipes, (e) => e.is_juv);

    return html`
        ${breadcrumb([], 'saison')}
        
        <h1>Saison ${saison}</h1>

        <h2>Classement Juvénile</h2>
        <p>Classement des tournois 1 à 4 (ne comprend pas les finales)</p>
        ${classement(equipes_juv, scores_juv)}

        <h2>Classement Cadet</h2>
        <p>Classement des tournois 1 à 4 (ne comprend pas les finales)</p>
        ${classement(equipes_cad, scores_cad)}
    `;
} 
