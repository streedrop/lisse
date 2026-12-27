import { html } from 'lit-html';

import { getEnrollment, clearEnrollment, confirmEnrollment } from '../security/mfa';

import { signOut } from '../security/auth';

export async function pageMfaSetup() {
    const { factorId, qrCode, secret } = await getEnrollment()

    return html`
        <h1>Configurer la double authentification</h1>
        <a href="https://www.microsoft.com/fr-ca/security/business/security-101/what-is-multifactor-authentication-mfa">Pourquoi ?</a>
        <p>Dans votre application d'authentification, veuillez ajouter ce code: </p>
        <img src=${qrCode} alt="QR code" />
        <p>Ou entrez cette clé manuellement : <code>${secret}</code></p>
        
        <form @submit=${onSubmit} class="w-50">
            <label for="code" class="form-label mb-2">Veuillez entrer le code temporaire à 6 chiffres: </label>
            <input id="code" name="code" class="form-control mb-3" inputmode="numeric" maxlength="6" autocomplete="one-time-code" required />
            <p id="error" class="text-danger" role="alert"></p>
            <button class="btn btn-primary">Confirmer</button>
            <button type="button" class="btn btn-secondary" @click=${async () => { clearEnrollment(); await signOut(); }}>Annuler</button>
        </form>
    `;

    async function onSubmit(e) {
        e.preventDefault();
        const form = e.target;
        try {
            await confirmEnrollment(factorId, form.code.value);
            clearEnrollment();
            window.dispatchEvent(new Event('auth-change'));
        } catch {
            form.querySelector('#error').textContent = 'Code invalide, réessayez';
        }
    }
}
