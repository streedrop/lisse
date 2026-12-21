import { html } from 'lit-html';

export function toggleGroup({ name, label, options, selected, onChange }) {
    return html`
        <div class="btn-group align-self-center" role="group" aria-label=${label}>
            ${options.map(({ value, icon, label }) => html`
                <input type="radio" class="btn-check" name=${name} id="${name}-${value}"
                    autocomplete="off" .checked=${selected === value} @change=${() => onChange(value)} />
                <label class="btn btn-outline-secondary" for="${name}-${value}" title=${label}>
                    <i class="bi bi-${icon}" aria-hidden="true"></i>
                </label>
            `)}
        </div>
    `;
}
