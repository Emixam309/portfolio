/** Réglages communs à toutes les langues. */
export const site = {
  email: 'maxime@croisier.eu',
  linkedin: 'https://www.linkedin.com/in/maxime-croisier',
  github: 'https://github.com/Emixam309',
  /** Chemin du CV dans public/, par exemple '/cv-maxime-croisier.pdf'. null = pas de bouton sur le site publié. */
  cv: null as string | null,
};

export const palettes = ['ambre', 'glace'] as const;

/** Style publié. En local, le sélecteur en bas de page permet d'essayer l'autre palette. */
export const style: { palette: (typeof palettes)[number] } = { palette: 'ambre' };
