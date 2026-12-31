import { html } from "lit-html";

export function resolveScore(impros = [], ids) {
    const { p1, p2 } = resolveScorePenalites(impros, ids)

    const s1 = impros.filter((i) => i.point_equipe1).length + p2;
    const s2 = impros.filter((i) => i.point_equipe2).length + p1;

    return { s1, s2 };
}

function resolveScorePenalites(impros = [], ids) {
    const { id1, id2 } = ids;
    let p1 = 0, p2 = 0;
    impros.forEach((i) =>
        i.penalite.forEach((p) => {
            // Si pénalité d'équipe ou si pénalité d'interprète, ajouter pénalité à la bonne équipe
            if(p.id_equipe == id1 || p.interprete?.equipe.id == id1) p1++;
            if(p.id_equipe == id2 || p.interprete?.equipe.id == id2) p2++;
        })
    )

    return { p1: Math.floor(p1/3), p2: Math.floor(p2/3) }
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
