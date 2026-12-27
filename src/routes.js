import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.min.css';

import './styles/palette.css';
import './styles/fonts.js';

import { html, render } from 'lit-html';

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
};

let lastRenderId = 0;

const MODE_2027 = import.meta.env.VITE_ONLY_CURRENT_SEASON !== 'false';

async function show() {
  const renderId = ++lastRenderId;

  // Retrieve required params from URL
  const [, requestedName = '', idOuSaison, section] = location.hash.split('/');

  // Login guard
  const { name, state } = await guard(requestedName);

  // Access requested page or default to main
  if (!(name in routes)) notifyError(`Route not found: ${name}`);
  const page = routes[name] ?? pageMain;
  const content = await page(MODE_2027 ? idOuSaison ?? 2027 : idOuSaison);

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
