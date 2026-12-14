import 'bootstrap/dist/css/bootstrap.min.css';
import { html, render } from 'lit-html';

import { pageMain } from './main/main';
import { pageEcoles } from './ecoles/ecoles';

const routes = {
  '#/': pageMain,
  '#/ecoles': pageEcoles,
};

async function afficher() {
  const hash = location.hash;
  const page = routes[hash] ?? pageMain;
  const contenu = await page();

  if (hash !== location.hash) return;

  render(html`<div class="container mt-4">${contenu}</div>`, app);
}

window.addEventListener('hashchange', afficher);
afficher();
