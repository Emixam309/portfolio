// Vérifie le site construit : accessibilité, mobile, clavier, animations, requêtes externes.
import { AxeBuilder } from '@axe-core/playwright';
import { ouvrir } from './navigateur.mjs';
const { url, navigateur, fermer } = await ouvrir();
let echecs = 0;
const test = (nom, ok, detail = '') => { if (!ok) echecs++; console.log(`${ok ? 'OK   ' : 'ÉCHEC'} ${nom}${ok ? '' : ` ${detail}`}`); };

const ctx = await navigateur.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: 'dark' });
const page = await ctx.newPage();
const externes = [], erreurs = [];
page.on('request', (r) => { if (!r.url().startsWith(url) && !r.url().startsWith('data:')) externes.push(r.url()); });
page.on('pageerror', (e) => erreurs.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(1800);

// Lecture des voix : à tout instant du début, les barres levées sont à gauche des barres basses.
const barres = await page.evaluate(() => {
  const is = [...document.querySelectorAll('.voix i')];
  is.forEach((i) => i.getAnimations().forEach((a) => { a.pause(); a.currentTime = 1800; }));
  return is.map((i) => Number(getComputedStyle(i).opacity) > 0.9);
});
const limite = barres.indexOf(false);
test('voix animées de gauche à droite', limite > 3 && limite < 20 && barres.slice(limite + 1).every((b) => !b), barres.join());

// Clic : l'onde doit éclaircir les points autour du clic, à chaque fois.
const lumiere = () => page.evaluate(() => {
  const c = document.querySelector('#fond'), r = c.width / c.clientWidth;
  const d = c.getContext('2d').getImageData(150 * r, 480 * r, 260 * r, 160 * r).data;
  let s = 0; for (let i = 3; i < d.length; i += 4) s += d[i]; return s;
});
let reussis = 0;
for (let i = 0; i < 4; i++) {
  await page.waitForTimeout(3400);
  const avant = await lumiere();
  await page.mouse.click(280, 560);
  let pic = 0; // le pic arrive entre 0,2 et 0,6 s selon le relief
  for (let k = 0; k < 6; k++) { await page.waitForTimeout(100); pic = Math.max(pic, await lumiere()); }
  if (pic > avant * 1.1) reussis++;
}
test('chaque clic lance une onde', reussis === 4, `${reussis}/4`);

// Visuels : arrêtés hors de l'écran, lus à l'écran, arrêtés de nouveau après.
const joue = () => page.evaluate(() => document.querySelector('.sources').getAnimations()[0].playState);
const etats = [await joue()];
await page.locator('.sources').scrollIntoViewIfNeeded();
await page.waitForTimeout(1200);
etats.push(await joue());
await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
await page.waitForTimeout(300);
etats.push(await joue());
test('visuels animés seulement à l’écran', etats.join() === 'paused,running,paused', etats.join());

// Apparition : cachés au départ, entièrement visibles après défilement.
await page.reload({ waitUntil: 'networkidle' });
const caches = await page.locator('.cache').count();
const bas = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y <= bas; y += 400) { await page.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(60); }
await page.waitForTimeout(1800);
const restants = await page.evaluate(() => [...document.querySelectorAll('.apparait')].filter((e) => getComputedStyle(e).opacity !== '1').length);
test('blocs cachés puis tous visibles après défilement', caches > 10 && !restants, `${caches} cachés, ${restants} encore invisibles`);

test('aucune requête externe', !externes.length, externes.join());
test('aucune erreur JavaScript', !erreurs.length, erreurs.join());

for (const chemin of ['', 'en/']) for (const largeur of [320, 390, 768, 1280]) {
  await page.setViewportSize({ width: largeur, height: 800 });
  await page.goto(url + chemin);
  const trop = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  test(`pas de débordement à ${largeur} px (/${chemin})`, trop <= 0, `${trop} px`);
}

const calme = await navigateur.newContext({ reducedMotion: 'reduce' });
for (const [palette, chemin] of [['ambre', ''], ['glace', ''], ['ambre', 'en/'], ['ambre', '404.html']]) for (const theme of ['dark', 'light']) {
  const p = await calme.newPage();
  await p.emulateMedia({ colorScheme: theme });
  await p.evaluate((v) => { document.documentElement.dataset.palette = v; }, palette);
  await p.goto(url + chemin);
  const { violations } = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice']).analyze();
  test(`accessibilité axe (${palette}, ${theme === 'dark' ? 'sombre' : 'clair'}, /${chemin})`, !violations.length, violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ; ')}`).join(' | '));
  await p.close();
}
const p = await calme.newPage();
await p.goto(url);
// Thème : sombre ou clair selon le réglage du visiteur.
const fondPage = async (theme) => { await p.emulateMedia({ colorScheme: theme }); return p.evaluate(() => getComputedStyle(document.body).backgroundColor); };
const fonds = [await fondPage('dark'), await fondPage('light')];
test('thème clair ou sombre selon le visiteur', fonds.join() === 'rgb(18, 16, 13),rgb(250, 248, 246)', fonds.join(' / '));
// Bouton de thème : il inverse le thème, et le choix survit au rechargement.
await p.emulateMedia({ colorScheme: 'dark' });
const fondActuel = () => p.evaluate(() => getComputedStyle(document.body).backgroundColor);
await p.click('#theme');
const choisi = await fondActuel();
await p.reload();
const garde = await fondActuel();
await p.click('#theme');
const retour = await fondActuel();
await p.evaluate(() => localStorage.removeItem('theme'));
await p.reload();
test('bouton de thème, choix conservé au rechargement', [choisi, garde, retour].join() === [fonds[1], fonds[1], fonds[0]].join(), [choisi, garde, retour].join(' / '));
await p.keyboard.press('Tab');
test('lien d’évitement au premier Tab', await p.evaluate(() => document.activeElement.className === 'evitement'));
test('animations coupées sur demande', await p.evaluate(() => document.getAnimations().length === 0));

await p.goto(url);
await p.click('a[hreflang="en"]');
const versEn = p.url() === `${url}en/` && (await p.getAttribute('html', 'lang')) === 'en';
await p.click('a[hreflang="fr"]');
test('changement de langue dans les deux sens', versEn && p.url() === url && (await p.getAttribute('html', 'lang')) === 'fr');

const sansJs = await (await navigateur.newContext({ javaScriptEnabled: false })).newPage();
await sansJs.goto(url);
test('contenu présent sans JavaScript', (await sansJs.locator('h1').textContent()).includes('Maxime Croisier') && (await sansJs.locator('.projet').count()) >= 3);

await fermer();
process.exit(echecs ? 1 : 0);
