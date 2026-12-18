import { html } from 'lit-html';
import { verifyCode } from '../security/mfa';

import { signOut } from '../security/auth';

export async function pageMfaVerification() {
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    try {
      await verifyCode(form.code.value);
      window.dispatchEvent(new Event('auth-change'));
    } catch {
      form.querySelector('#error').textContent = 'Code invalide, réessayez';
    }
  };

  return html`
    <h1>Code de vérification</h1>
    <form @submit=${onSubmit} class="w-50">
        <label for="code" class="form-label mb-2">Entrez le code de vérification de votre application d'authentification.</label>
        <input id="code" name="code" class="form-control mb-3" inputmode="numeric" maxlength="6" autocomplete="one-time-code" required />
        <p id="error" class="text-danger" role="alert"></p>
        <button class="btn btn-primary">Vérifier</button>
        <button type="button" class="btn btn-secondary" @click=${() => signOut()}>Annuler</button>
    </form>
  `;
}
