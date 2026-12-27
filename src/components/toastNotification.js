import { html, render } from 'lit-html';
import { Toast } from 'bootstrap';

// Lives on document.body so page re-renders never remove it
const container = document.createElement('div');
container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
document.body.append(container);

function show(message, { variant, icon, delay }) {
  const wrapper = document.createElement('div');

  render(html`
    <div class="toast align-items-center text-bg-${variant} border-0"
         role="alert" aria-live="assertive" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body d-flex gap-2">
          <i class="bi bi-${icon}" aria-hidden="true"></i>
          <span>${message}</span>
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto"
                data-bs-dismiss="toast" aria-label="Fermer"></button>
      </div>
    </div>
  `, wrapper);

  const toastElement = wrapper.firstElementChild;
  container.append(toastElement);

  // Remove from the DOM once hidden
  toastElement.addEventListener('hidden.bs.toast', () => toastElement.remove());
  Toast.getOrCreateInstance(toastElement, { delay }).show();
}

// message: French text for the user. err: the real error, only logged to the console.
export function notifyError(message, err) {
  if (err) console.error(err);
  show(message, { variant: 'danger', icon: 'exclamation-triangle-fill', delay: 8000 });
}

export function notifySuccess(message) {
  show(message, { variant: 'success', icon: 'check-circle-fill', delay: 3000 });
}