import { html } from 'lit-html';
import { keyed } from 'lit-html/directives/keyed.js';

import DEFAULT_PHOTO from './assets/Logo_LISSE_couleur.png'

import { supabase } from './supabase';

// Spinner while photos are loading
function resolved(e, reussi) {
  const img = e.target;
  img.previousElementSibling.classList.add('d-none'); // hide the spinner
  img.hidden = !reussi;
}

// Only a photo in a square with a spinner while it loads
export const photo = (url, alt, width, height) => keyed(url, html`
  <div class="d-flex align-items-center justify-content-center overflow-hidden"
    style="width: ${width}px; height: ${height}px;">
    <div class="spinner-border" role="status">
      <span class="visually-hidden">Chargement...</span>
    </div>
    <img src=${url ?? DEFAULT_PHOTO} alt=${alt} hidden
      style="width: 100%; height: 100%; object-fit: cover;"
      @load=${(e) => resolved(e, true)}
      @error=${(e) => resolved(e, false)}>
  </div>
`);

// Photo as part of a card
export const photoCard = (url, alt, height = 200) => html`
  <img src=${url ?? DEFAULT_PHOTO} class="card-img-top" alt=${alt}
    style="height: ${height}px; object-fit: cover;" />
`;

// Methods to access photos
const ACCESS_DURATION = 300; // seconds (5 minutes)

export function publicUrl(folder, relativeUrl) {
  if(!relativeUrl) return DEFAULT_PHOTO
  return supabase.storage.from('public_photos').getPublicUrl(`${folder}/${relativeUrl}`).data.publicUrl;
}

export async function privateUrl(relativeUrl) {
  if (!relativeUrl) return null;

  const { data, error } = await supabase.storage
    .from('private_photos')
    .createSignedUrl(relativeUrl, ACCESS_DURATION);

  if (error) {
    console.warn('Photo inaccessible :', error.message);
    return null;
  }
  return data.signedUrl;
}

/**
 * Ajoute un attribut photoUrl: [lien] à chaque objet du tableau.
 * 
 * @param {Array} entities - Entités auxquelles ajouter leurs photos respectives. 
 * @param {string} folder - Nom du fichier (souvent le nom de l'entité) pour savoir où chercher les photos.
 * @returns 
 */
export async function addPrivatePhotoUrls(entities, folder) {
  // Retour anticipé si 0 entités
  if (entities.length === 0) return entities;

  const paths = entities.filter((e) => e.photo).map((e) => `${folder}/${e.photo}`);

  // Retour anticipé si aucune entité n'a de photo
  if (paths.length === 0) return entities.map((e) => ({...e, photoUrl: null}));

  // Créer des URLs temporaire aux photos accédées
  const { data: urls, error } = await supabase.storage
    .from('private_photos')
    .createSignedUrls(paths, ACCESS_DURATION);

  if (error) console.warn('Photos inaccessibles :', error.message);

  // Pour le retour, conserver seulement les attributs du path de base et l'URL généré
  const urlByPath = new Map(urls?.map((u) => [u.path, u.signedUrl]));

  return entities.map((e) => ({
    ...e,
    photoUrl: urlByPath.get(`${folder}/${e.photo}`) ?? null,
  }));
}
