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
    try { localStorage.setItem(name, mode); } catch {}
};

const listView = (items, listItem) => html`
    <div class="list-group w-50">
        ${items.map((i) => listItem(i))}
    </div>
`;

const cardView = (items, cardItem) => html`
    <div class="d-flex flex-wrap gap-3">
        ${items.map((i) => cardItem(i))}
    </div>
`;

export function listWithViewToggle({ name, items, listItem, cardItem }) {
    const views = {
        list: () => listView(items, listItem),
        card: () => cardView(items, cardItem),
    };
    const container = document.createElement('div'); // only this part gets redrawn

    const draw = (mode) => {
        saveMode(name, mode);
        render(views[mode](), container);
    };

    const initialMode = loadMode(name);
    draw(initialMode);

    return html`
        <div class="d-flex justify-content-start mb-3">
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
