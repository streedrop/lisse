import { html } from "lit-html";

export function resolveScore(impros = []) {
    const s1 = impros.filter((i) => i.point_equipe1).length;
    const s2 = impros.filter((i) => i.point_equipe2).length;

    return { s1, s2 };
}

function texteResultat(statut, { s1, s2 }, equipe1, equipe2) {
    if (statut === 'planifie') return 'Match planifié';

    const enCours = statut === 'en_cours';

    if (s1 === s2) return enCours ? 'Match présentement ex-aequo' : 'Match nul';

    const [gagnant, scoreGagnant, scorePerdant] =
        s1 > s2 ? [equipe1, s1, s2] : [equipe2, s2, s1];

    return enCours
        ? `${gagnant.nom} est présentement en avance ${scoreGagnant} à ${scorePerdant}`
        : `Victoire de ${scoreGagnant} à ${scorePerdant} pour ${gagnant.nom}`;
}

export const resultat = (statut, score, equipe1, equipe2) => html`<span>${texteResultat(statut, score, equipe1, equipe2)}</span>`;
