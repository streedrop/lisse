import { html } from 'lit-html';

import { signOut } from '../security/auth';

import { toggleGroup } from './toggleGroup';

const root = document.documentElement;
root.dataset.bsTheme = localStorage.getItem('theme') ?? 'light';

const THEMES = [
    { value: 'light', icon: 'sun-fill',  label: 'Thème clair' },
    { value: 'dark',  icon: 'moon-fill', label: 'Thème sombre' },
];

function changerTheme(value) {
    root.dataset.bsTheme = value;
    localStorage.setItem('theme', value);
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
                                ${navLink('#/staff', 'Staff', 'staff')}
                                ${navLink('#/ecoles', 'Écoles', 'ecole')}
                                ${navLink('#/equipes', 'Équipes', 'equipe')}
                                ${navLink('#/coachs', 'Coachs', 'coach')}
                                ${navLink('#/interpretes', 'Interprètes', 'interprete')}
                                ${navLink('#/tournois', 'Tournois', 'tournoi')}
                                ${navLink('#/matchs', 'Matchs', 'match')}
                            </div>
                        </div>` : ''
                    }
                    <div class="navbar-nav gap-3">
                        ${toggleGroup({
                            name: 'theme',
                            label: 'Thème',
                            options: THEMES,
                            selected: root.dataset.bsTheme,
                            onChange: changerTheme,
                        })}
                        ${state == 'done' ? html`<a class="nav-link" href="#" @click=${() => signOut()}>Déconnexion</a>` : ''}
                    </div>
                </div>
            </nav>
        </header>
    `;
}
