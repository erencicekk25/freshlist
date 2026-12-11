import { CUBBY_LINKS, STORE_LINKS } from './config.js';

// Store buttons: show the link if published, otherwise a "coming soon" note.
// data-product="cubby" uses Cubby's links; anything else is FreshList.
for (const el of document.querySelectorAll('[data-store]')) {
  const links = el.dataset.product === 'cubby' ? CUBBY_LINKS : STORE_LINKS;
  const url = links[el.dataset.store];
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
