import { STORE_LINKS } from './config.js';

// Store buttons: show the link if published, otherwise a "coming soon" note.
for (const el of document.querySelectorAll('[data-store]')) {
  const url = STORE_LINKS[el.dataset.store];
  if (url) {
    el.href = url;
  } else {
    el.removeAttribute('href');
    el.setAttribute('aria-disabled', 'true');
    el.classList.add('is-soon');
    el.querySelector('.soon')?.removeAttribute('hidden');
  }
}

for (const el of document.querySelectorAll('[data-year]')) {
  el.textContent = String(new Date().getFullYear());
}
