import { html } from "lit-html";

function resolveClassement(equipes, matchs) {
    // id d'équipe => sa position dans le tableau
    const indexParId = new Map(equipes.map((e, index) => [e.id, index]));

    // ajout de impros_won et du nb de parties jouées à chaque équipe
    equipes = equipes.map(e => ({...e, impros: 0, impros_won: 0, parties: 0, parties_won: 0}))

    // Pour chaque match
    matchs.forEach((m) => {
        // +1 partie jouée pour chaque équipe
        equipes[indexParId.get(m.id_equipe1)].parties++;
        equipes[indexParId.get(m.id_equipe2)].parties++;
        let pts1 = 0, pts2 = 0;

        // Pour chaque impro d'un match
        m.impro.forEach(i => {
            // +1 impro jouée pour chaque équipe
            equipes[indexParId.get(m.id_equipe1)].impros++;
            equipes[indexParId.get(m.id_equipe2)].impros++;

            // compteur de points pour un match
            if (i.point_equipe1) pts1++;
            if (i.point_equipe2) pts2++;   
        })
        // +x impros gagnées dans ce match
        equipes[indexParId.get(m.id_equipe1)].impros_won += pts1;
        equipes[indexParId.get(m.id_equipe2)].impros_won += pts2;

        // +1 match gagné pour l'équipe victorieuse
        if(pts1 > pts2)
            equipes[indexParId.get(m.id_equipe1)].parties_won++;
        else if(pts1 < pts2)
            equipes[indexParId.get(m.id_equipe2)].parties_won++;
    });

    // Trier par matchs gagnés, si égal par impros gagnées
    equipes.sort((e1, e2) =>
        e2.parties_won - e1.parties_won ||
        e2.impros_won - e1.impros_won
    );

    return equipes;
}

const classementRow = (equipe, displayed_pos) => html`
    <tr>
        <td>${displayed_pos}</td>
        <th scope="row">${equipe.nom}</th>
        <td>${equipe.parties}</td>
        <td>${equipe.parties_won}</td>
        <td>${equipe.impros}</td>
        <td>${equipe.impros_won}</td>
    </tr>
`;

export function classement(equipes, matchs) {

    const classement = resolveClassement(equipes, matchs);

    let displayed_pos = 1;

    return html`
        <table class="table classement">
            <thead>
                <tr>
                    <th scope="col">Position</th>
                    <th scope="col">Équipe</th>
                    <th scope="col">Parties jouées</th>
                    <th scope="col">Parties gagnées</th>
                    <th scope="col">Impros jouées</th>
                    <th scope="col">Impros gagnées</th>
                </tr>
            </thead>
            <tbody>
                ${classement.map((equipe, index) => {
                    // Afficher une position plus haute seulement si l'équipe précédente est meilleure
                    if (index > 0 && !(equipe.parties_won === classement[index - 1].parties_won && equipe.impros_won === classement[index - 1].impros_won))
                        displayed_pos = index + 1;

                    return classementRow(equipe, displayed_pos)
                })}
            </tbody>
        </table>
    `
}
