// Régénère public/og.png à partir du site construit (à relancer après un changement de style).
import { ouvrir } from './navigateur.mjs';
const { url, navigateur, fermer } = await ouvrir();
const page = await navigateur.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
await page.goto(url);
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({ content: '.barre,.presentation .liens,.dispo{display:none!important}.entete{min-height:630px!important}' });
await page.waitForTimeout(300);
await page.screenshot({ path: 'public/og.png' });
await fermer();
console.log('public/og.png créé.');
