import { getCurrentState } from './auth';

const AUTH_ROUTES = ['connexion', 'mfa-enroll', 'mfa-verify'];

export async function guard(requestedName) {
    // À quelle étape de la connexion est-on rendu?
    const state = await getCurrentState();

    // On est pas connecté encore: forcer l'URL à l'état de connexion actuel
    if (state !== 'done') return { name: state, state };

    // On est déjà connecté mais on essaie d'accéder aux pages de connexion: bloquer les pages de connexion et aller vers l'accueil
    if (AUTH_ROUTES.includes(requestedName)) return { name: '', state };

    // Laisser passer la page demandée normalement, en retournant l'état de connexion actuel
    return { name: requestedName, state };
}
