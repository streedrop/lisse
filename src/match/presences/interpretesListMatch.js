import { html } from 'lit-html';
import './etoile.css';

const etoile = (arbitre = false) => html`
    <span class="star-hover position-relative d-inline-block">
        <i class="bi bi-star fs-3" aria-hidden="true"></i>
        <i class="bi bi-star-fill text-warning fs-3 position-absolute top-0 start-0 star-fill" aria-hidden="true"></i>
        ${arbitre ?
            html`
                    <span class="star-letter position-absolute top-50 start-50 translate-middle fw-bold"
                style="font-size: .6rem; margin-top: 1px;" aria-hidden="true">A</span>
            ` : ''
        }
    </span>
`

function interpreteListItem(interprete) {
    const { id_equipe, is_cap, prenom, nom, numero, secondaire } = interprete;

    return html`
    <div href="#/equipe/${id_equipe}/interpretes" class="list-group-item d-flex gap-3">
        <span class="${is_cap ? "" : "invisible"}">(C)</span>
        <span class="fw-bold">${prenom} ${nom}</span>
        <span class="text-secondary">${numero ? `#${numero}`:''}</span>
        <div class="d-flex flex-grow-1 gap-3 justify-content-end">
            ${etoile()}
            ${etoile(true)}
            <button type="button" class="btn btn-success btn-sm d-flex gap-2" @click=${() => {}}>
                <i class="bi bi-person-check" aria-hidden="true"></i>
                <span>Présent(e)</span>
            </button>
            <button type="button" class="btn btn-danger btn-sm d-flex gap-2" @click=${() => {}}>
                <i class="bi bi-person-x" aria-hidden="true"></i>
                <span>Absent(e)</span>
            </button>
        </div>
    </div>
    `;
}

export function interpretesListMatch(interpretes){
    
    return html`
        <div class="list-group w-50">
            ${interpretes.map((interprete) => interpreteListItem(interprete))}
        </div>
    `
}
