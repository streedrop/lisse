import { html, render } from 'lit-html';
import { toggleGroup } from './toggleGroup';

const VIEWS = [
    { value: 'list', icon: 'list-ul', label: 'Vue liste' },
    { value: 'card', icon: 'grid', label: 'Vue cartes' },
];

const loadMode = (name) => {
    try {
        const saved = localStorage.getItem(name);
        return VIEWS.some((v) => v.value === saved) ? saved : 'list';
    } catch {
        return 'list';
    }
};

const saveMode = (name, mode) => {
    try { 
        localStorage.setItem(name, mode); 
    } catch {
        // On ignore les erreurs de localStorage car c'est juste un nice-to-have pour les préférences utilisateur
    }
};

// Rendu d'UNE liste selon le mode (fonction pure, pas d'état)
export function itemsView({ mode, items, listItem, cardItem }) {
    return mode === 'card'
        ? html`<div class="d-flex flex-wrap gap-3">${items.map((i) => cardItem(i))}</div>`
        : html`<div class="list-group">${items.map((i) => listItem(i))}</div>`;
}

// Un seul sélecteur + tout le contenu de la page qui en dépend
export function withViewToggle({ name, title, content }) {
    const container = document.createElement('div'); // seule cette partie est redessinée

    const draw = (mode) => {
        saveMode(name, mode);
        render(content(mode), container);
    };

    const initialMode = loadMode(name);
    draw(initialMode);

    return html`
        <div class="d-flex justify-content-start gap-3">
            ${title}
            ${toggleGroup({
                name,
                label: "Mode d'affichage",
                options: VIEWS,
                selected: initialMode,
                onChange: draw,
            })}
        </div>
        ${container}
    `;
}
