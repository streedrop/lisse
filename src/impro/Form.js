import { html } from "lit-html";

import { createImpro } from "./api";
import { notifyError, notifySuccess } from "../components/toastNotification";

export function improForm(equipe1, equipe2, id_match, numero, onChange){

    async function onSubmit(e) {
        e.preventDefault();
        const data = new FormData(e.target);

        const textOrNull = (name) => data.get(name)?.trim() || null;

        const impro = {
            id_match,
            numero,
            theme: textOrNull('theme'),
            nb_interpretes: textOrNull('nb_interpretes'),
            categorie: textOrNull('categorie'),
            duree: textOrNull('duree'),
            is_comparee: data.has('is_comparee'),
            is_mixte: data.has('is_mixte'),
            point_equipe1: data.has('point_equipe1'),
            point_equipe2: data.has('point_equipe2'),
        };

        try {
            await createImpro(impro);
            e.target.reset();
            await onChange();
            notifySuccess("Ajoutée.");
        } catch (err) {
            notifyError("Erreur lors de l'ajout.", err);
        }
    }

    return html`
        <form @submit=${onSubmit} class="card card-body d-flex flex-column gap-2 w-75 mt-2">
            <div class="row">
                <div class="col-6">
                    <label class="form-label" for="theme">Thème</label>
                    <input type="text" class="form-control" id="theme" name="theme" placeholder="(Sans thème)">
                </div>
                <div class="col-3">
                    <label class="form-label" for="nb_interpretes">Nombre d'interprètes</label>
                    <input type="text" class="form-control" id="nb_interpretes" name="nb_interpretes" placeholder="Illimité">
                </div>
                <div class="col-3">
                    <label class="form-label" for="categorie">Catégorie</label>
                    <input type="text" class="form-control" id="categorie" name="categorie" placeholder="Libre">
                </div>
            </div>
            <div class="row">
                <div class="col-6">
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" name="is_comparee" id="is_comparee">
                        <label class="form-check-label" for="is_comparee">Comparée</label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" name="is_mixte" id="is_mixte">
                        <label class="form-check-label" for="is_mixte">Mixte</label>
                    </div>
                </div>
                <div class="col-3">
                    <label class="form-label" for="duree">Durée</label>
                    <input type="text" class="form-control" id="duree" name="duree" placeholder="Durée inconnue">
                </div>
            </div>
            <div class="row">
                <div class="col-9 order-2">
                    <div class="form-check form-check-reverse">
                        <input class="form-check-input" type="checkbox" name="point_equipe1" id="point_equipe1">
                        <label class="form-check-label" for="point_equipe1"><span class="fw-bold">+1 Point </span>${equipe1}</label>
                    </div>
                    <div class="form-check form-check-reverse">
                        <input class="form-check-input" type="checkbox" name="point_equipe2" id="point_equipe2">
                        <label class="form-check-label" for="point_equipe2"><span class="fw-bold">+1 Point </span>${equipe2}</label>
                    </div>
                </div>
                <div class="col-3 align-self-end order-1">
                    <button type="submit" class="btn btn-primary">Ajouter</button>
                </div>
            </div>
        </form>
    `;
}
