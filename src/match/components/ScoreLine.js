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
            // Un peu tryhard (si la condition retourne vrai c'est 1, faux c'est 0)
            p1 += (p.id_equipe == id1 || p.interprete?.equipe.id == id1)
            p2 += (p.id_equipe == id2 || p.interprete?.equipe.id == id2)
        })
    )

    // Points à ajouter à l'autre équipe si une équipe a plus de 3 pénalités
    return { p1: Math.floor(p1 / 3), p2: Math.floor(p2 / 3) }
}

function texteResultat(equipes, statut, score) {
    const { s1, s2 } = score;
    if (statut === 'planifie') return 'Match planifié';

    const enCours = statut === 'en_cours';

    if (s1 === s2) return enCours ? 'Match présentement ex-aequo' : 'Match nul';

    const [gagnant, scoreGagnant, scorePerdant] =
        s1 > s2 ? [equipes[0], s1, s2] : [equipes[1], s2, s1];

    return enCours
        ? `${gagnant.nom} est présentement en avance ${scoreGagnant} à ${scorePerdant}`
        : `Victoire de ${scoreGagnant} à ${scorePerdant} pour ${gagnant.nom}`;
}

export const resultat = (equipes, statut, score) => html`<span>${texteResultat(equipes, statut, score)}</span>`;
