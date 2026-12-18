import { html } from 'lit-html';

import { signOut } from '../security/auth';

const root = document.documentElement;
root.dataset.bsTheme = localStorage.getItem('theme') ?? 'light';

function changerTheme(e) {
    root.dataset.bsTheme = e.target.value;
    localStorage.setItem('theme', e.target.value);
}

function themeOption(value) {
    return html`
    <input type="radio" class="btn-check" name="theme" id="theme-${value}"
      value="${value}" ?checked=${root.dataset.bsTheme === value} @change=${changerTheme}>
    <label class="btn btn-outline-secondary" for="theme-${value}"><i class="bi bi-${value == "light" ? "sun" : "moon"}-fill"></i></label>
  `;
}

function navLink(href, label, route) {
    const [, nom = ''] = location.hash.split('/');
    const active = nom === route || nom === `${route}s`;

    return html`
        <a class="nav-link ${active ? 'active' : ''}" href="${href}"
            aria-current=${active ? 'page' : 'false'}>${label}</a>
    `;
}

export function header(state) {
    return html`
        <header>
            <nav class="navbar navbar-expand-lg bg-body-tertiary">
                <div class="container">
                    <a class="navbar-brand" href="#/">
                        Répertoire LISSE
                    </a>

                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" 
                        aria-controls="navbarNav" aria-expanded="false" aria-label="Ouvrir le menu">
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    ${state == 'done' ?
                    html`
                        <div class="collapse navbar-collapse" id="navbarNav">
                            <div class="navbar-nav">
                                ${navLink('#/', 'Accueil', '')}
                                ${navLink('#/ecoles', 'Écoles', 'ecole')}
                                ${navLink('#/equipes', 'Équipes', 'equipe')}
                                ${navLink('#/coachs', 'Coachs', 'coach')}
                                ${navLink('#/interpretes', 'Interprètes', 'interprete')}
                            </div>
                        </div>` : ''
                    }
                    <div class="navbar-nav gap-3">
                        <div class="btn-group" role="group" aria-label="Thème">
                            ${themeOption('light')}
                            ${themeOption('dark')}
                        </div>
                        ${state == 'done' ? html`<a class="nav-link" href="#" @click=${() => signOut()}>Déconnexion</a>` : ''}
                    </div>
                </div>
            </nav>
        </header>
    `;
}
