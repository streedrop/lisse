import 'bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import 'tom-select/dist/css/tom-select.bootstrap5.css';

import './styles/palette.css';
import './styles/fonts.js';

import { html, render } from 'lit-html';

import { ONLY_CURRENT_SEASON } from './security/env';

import { onAuthChange } from './security/auth';
import { guard } from './security/guard';
import { pageMfaSetup } from './login/mfaSetup';
import { pageMfaVerification } from './login/mfaVerification';

import { header } from './components/header';
import { lienMain } from './main/main';

import { pageMain } from './main/main';
import { pageLogin } from './login/login';
import { pageEcoles } from './ecoles/ListPage';
import { pageEcole } from './ecoles/DetailPage';
import { pageEquipes } from './equipes/ListPage';
import { pageEquipe } from './equipes/DetailPage';
import { pageCoachs } from './coach/ListPage';
import { pageInterpretes } from './interprete/ListPage';
import { pageTournois } from './tournoi/ListPage';
import { pageTournoi } from './tournoi/DetailPage';
import { pageMatch } from './match/DetailPage';
import { pageStaff } from './staff/ListPage';
import { pageSaison } from './saison/Page.js';
import { notifyError } from './components/toastNotification.js';

const routes = {
  '': pageMain,
  'connexion': pageLogin,
  'mfa-enroll': pageMfaSetup,
  'mfa-verify': pageMfaVerification,
  'ecoles': pageEcoles,
  'ecole': pageEcole,
  'equipes': pageEquipes,
  'equipe': pageEquipe,
  'coachs': pageCoachs,
  'interpretes': pageInterpretes,
  'tournois' : pageTournois,
  'tournoi' : pageTournoi,
  'match' : pageMatch,
  'staff' : pageStaff,
  'saison': pageSaison,
};

let lastRenderId = 0;

async function show() {
  const renderId = ++lastRenderId;

  // "#/equipes/3/section?saison=2027" -> path "/equipes/3/section", query "saison=2027"
  const [path, query = ''] = location.hash.slice(1).split('?');
  const [, requestedName = '', id, section] = path.split('/');
  const params = new URLSearchParams(query);
  const saison = params.get('saison') ?? (ONLY_CURRENT_SEASON ? 2027 : undefined);

  // Login guard
  const { name, state } = await guard(requestedName);

  // Access requested page or default to main
  if (!(name in routes)) notifyError(`Route not found: ${name}`);
  const page = routes[name] ?? pageMain;
  const content = await page({ id, saison });

  // A newer render started while this one was loading: drop this one
  if (renderId !== lastRenderId) return;

  // Render content
  render(html`
    ${header(state)}
    <div class="container mt-4 d-flex flex-column gap-4">

      ${content}

      ${lienMain()}
    </div>
  `, document.getElementById('app'));

  if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
}

window.addEventListener('hashchange', show);
window.addEventListener('auth-change', show);
onAuthChange(show);
show();
