import { html } from 'lit-html';

import { signIn } from '../security/auth';

export async function pageLogin() {
    return html`
        <h1>Connexion</h1>
        <form id="login-form" class="w-50" @submit=${onLoginSubmit}>
            <div class="mb-3">
                <label for="email" class="form-label">Courriel</label>
                <input id="email" name="email" type="email" class="form-control" autocomplete="username" required />
            </div>
            <div class="mb-3">
                <label for="password" class="form-label">Mot de passe</label>
                <input id="password" name="password" type="password" class="form-control" autocomplete="current-password" required />
            </div>
            <p id="error" class="text-danger" role="alert"></p>
            <button type="submit" class="btn btn-primary">Se connecter</button>
        </form>
    `;
}

async function onLoginSubmit(e) {
    e.preventDefault();
    const form = e.target;
    try {
        await signIn(form.email.value, form.password.value);
        form.password.value = '';
        window.dispatchEvent(new Event('auth-change'))
    } catch {
        form.querySelector('#error').textContent = 'Courriel ou mot de passe invalide';
    }
}
