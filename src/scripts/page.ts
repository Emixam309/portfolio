import { creerFond } from './fond';

creerFond(document.querySelector<HTMLCanvasElement>('#fond')!);

// Copie de l'adresse
const copier = document.querySelector<HTMLButtonElement>('#copier')!;
const etat = document.querySelector('#etat')!;
const libelle = copier.textContent;
copier.hidden = false;
copier.addEventListener('click', async () => {
  let message = copier.dataset.ok!;
  try { await navigator.clipboard.writeText(copier.dataset.email!); } catch { message = copier.dataset.echec!; }
  copier.textContent = etat.textContent = message;
  setTimeout(() => { copier.textContent = libelle; etat.textContent = ''; }, 2500);
});

// Entrée des blocs, une seule fois, et seulement pour ceux qui ne sont pas déjà à l'écran.
const vue = new IntersectionObserver((entrees) => {
  for (const e of entrees) {
    if (!e.isIntersecting) continue;
    e.target.classList.add('vu');
    vue.unobserve(e.target);
  }
}, { rootMargin: '40px 0px' });
document.querySelectorAll('.apparait').forEach((e) => { if (e.getBoundingClientRect().top > innerHeight) vue.observe(e); });
