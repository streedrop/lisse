import { html } from 'lit-html';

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

export function header() {
    return html`
        <header>
            <nav class="navbar bg-body-tertiary">
                <div class="container">
                    <a class="navbar-brand" href="#/">
                        Répertoire LISSE
                    </a>
                    <div class="btn-group" role="group" aria-label="Thème">
                        ${themeOption('light')}
                        ${themeOption('dark')}
                    </div>
                </div>
            </nav>
        </header>
    `;
}
