import { html } from 'lit-html';
import { keyed } from 'lit-html/directives/keyed.js';

import { supabase } from './supabase';

function resolved(e, reussi) {
    const img = e.target;
    img.previousElementSibling.classList.add('d-none'); // hide the spinner
    img.hidden = !reussi;
}

function publicUrl(relativeUrl){
    return supabase.storage.from('public_photos').getPublicUrl(relativeUrl).data.publicUrl
}

export const photo = (url, alt, width, height) => keyed(url, html`
  <div class="d-flex align-items-center justify-content-center overflow-hidden"
    style="width: ${width}px; height: ${height}px;">
    <div class="spinner-border" role="status">
      <span class="visually-hidden">Chargement...</span>
    </div>
    <img src=${publicUrl(url)} alt=${alt} hidden
      style="width: 100%; height: 100%; object-fit: cover;"
      @load=${(e) => resolved(e, true)}
      @error=${(e) => resolved(e, false)}>
  </div>
`);

export const photoCard = (url, alt, height = 200) => html`
  <img src=${publicUrl(url)} class="card-img-top" alt=${alt} style="height: ${height}px; object-fit: cover;" />
  `
