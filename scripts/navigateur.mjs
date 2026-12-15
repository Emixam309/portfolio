// Lance le Chrome déjà installé et sert dist/ le temps d'une vérification.
import { chromium } from 'playwright-core';
import { preview } from 'astro';
export async function ouvrir() {
  const serveur = await preview({ root: '.', server: { port: 4399 }, logLevel: 'error' });
  const navigateur = await chromium.launch({ channel: process.env.NAVIGATEUR ?? 'chrome' });
  return { url: `http://localhost:${serveur.port}/`, navigateur, fermer: async () => { await navigateur.close(); await serveur.stop(); } };
}
