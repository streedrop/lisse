import { html } from "lit-html";

const PAGES = new Map([
    ['staff', 'Staff'],
    ['ecoles', 'Écoles'],
    ['equipes', 'Équipes'],
    ['coachs', 'Coachs'],
    ['interpretes', 'Interprètes'],
    ['tournois', 'Tournois'],
    ['saison', 'Saison']
])

export function breadcrumb(path = [], current) {
    const isMain = path.length === 0 && !current;

    return html`
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                ${isMain
                    ? html`<li class="breadcrumb-item active" aria-current="page">Accueil</li>`
                    : html`<li class="breadcrumb-item"><a href="#/">Accueil</a></li>`}

                ${path.map((p) => html`
                    <li class="breadcrumb-item">${
                        PAGES.get(p) ? html`<a href="#/${p}">${PAGES.get(p)}</a>` : p
                    }</li>
                `)}

                ${current
                    ? html`<li class="breadcrumb-item active" aria-current="page">${PAGES.get(current) ?? current}</li>`
                    : ''}
            </ol>
        </nav>
    `;
}
