import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.min.css';

import { html, render } from 'lit-html';

import { pageMain } from './main/main';
import { pageEcoles } from './ecoles/ecoles';
import { pageEcole } from './ecoles/ecole';
import { pageEquipes } from './equipes/equipes';
import { pageEquipe } from './equipes/equipe';
import { pageCoachs } from './coach/coachs';
import { pageCoach } from './coach/coach';
import { pageInterpretes } from './interprete/interpretes';

import { header } from './components/header';

const routes = {
  '': pageMain,
  'ecoles': pageEcoles,
  'ecole': pageEcole,
  'equipes': pageEquipes,
  'equipe': pageEquipe,
  'coachs': pageCoachs,
  'coach' : pageCoach,
  'interpretes' : pageInterpretes
};

async function afficher() {
  const hash = location.hash;
  const [, nom = '', id, section] = hash.split('/'); // '#/equipe/4/interpretes' → ['#', 'equipe', '4', 'interpretes']
  const page = routes[nom] ?? pageMain;
  const contenu = await page(id);

  if (hash !== location.hash) return;

  render(html`
    ${header()}
    <div class="container mt-4">
      ${contenu}
    </div>
    `, app);

  if(section)
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
}

window.addEventListener('hashchange', afficher);
afficher();
