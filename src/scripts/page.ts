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

// Apparition des blocs, une seule fois, l'un après l'autre. Ceux déjà à l'écran ne bougent pas.
const apparition = new IntersectionObserver((entrees) => {
  entrees.filter((e) => e.isIntersecting).forEach((e, i) => {
    const bloc = e.target as HTMLElement;
    bloc.style.setProperty('--retard', `${i * 90}ms`);
    bloc.classList.replace('cache', 'vu');
    apparition.unobserve(bloc);
  });
}, { rootMargin: '0px 0px -80px 0px' });
document.querySelectorAll('.apparait').forEach((bloc) => {
  if (bloc.getBoundingClientRect().top < innerHeight) return;
  bloc.classList.add('cache');
  apparition.observe(bloc);
});

// Visuels des projets : lus depuis le début quand ils sont à moitié à l'écran, remis à zéro une fois sortis.
const lecture = new IntersectionObserver((entrees) => {
  for (const { target, intersectionRatio } of entrees) {
    if (intersectionRatio >= 0.5) target.classList.remove('attente');
    else if (!intersectionRatio) {
      target.classList.add('attente');
      target.getAnimations({ subtree: true }).forEach((a) => { a.currentTime = 0; });
    }
  }
}, { threshold: [0, 0.5] });
document.querySelectorAll('.visuel').forEach((v) => lecture.observe(v));
