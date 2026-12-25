// Régénère les images de partage (français et anglais) à partir du site construit (à relancer après un changement de style).
import { ouvrir } from './navigateur.mjs';
const { url, navigateur, fermer } = await ouvrir();
const page = await navigateur.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce', colorScheme: 'dark' });
for (const [chemin, image] of [['', 'og.png'], ['en/', 'og-en.png']]) {
  await page.goto(url + chemin);
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: '.barre,.presentation .liens,.technos,.recherche{display:none!important}.entete{min-height:630px!important}' });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `public/${image}` });
  console.log(`public/${image} créé.`);
}
await fermer();
