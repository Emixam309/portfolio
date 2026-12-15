import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://croisier.eu',
  i18n: { defaultLocale: 'fr', locales: ['fr', 'en'] },
  integrations: [sitemap({ i18n: { defaultLocale: 'fr', locales: { fr: 'fr', en: 'en' } } })],
  // Le CSS est petit : l'inclure dans la page évite une requête bloquante.
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
