/** Structure d'une langue. Un passage « [[...]] » s'affiche comme un TODO visible. */
/** Un poste peut détailler ses réalisations en liste (points, sur un ou deux niveaux), après la phrase d'introduction (texte). */
/** Un projet est soit détaillé (problème, construction, choix), soit court (résumé seul). */
export interface Projet {
  id: string;
  titre: string;
  stack: string;
  resume?: string;
  probleme?: string;
  construit?: string;
  choix?: string;
  visuel: 'voix' | 'sources' | 'chaine' | 'chat';
  lien?: { texte: string; url: string };
  noteLien?: string;
}

/** Texte brut d'un site : superflu avant, partie utile, superflu après. */
export type Brut = [avant: string, utile: string, apres: string];

export interface Contenu {
  langue: string;
  locale: string;
  /** Image de partage, dans public/. */
  image: string;
  autreLangue: { code: string; nom: string; chemin: string };
  meta: { titre: string; description: string };
  nom: string;
  accroche: string;
  technos: string;
  recherche: string;
  nav: { projets: string; parcours: string; competences: string; contact: string };
  actions: { cv: string; email: string; copier: string; copie: string; echec: string; contenu: string; theme: string };
  apropos: { titre: string; texte: string };
  projets: { titre: string; libelles: { probleme: string; construit: string; choix: string }; liste: Projet[] };
  parcours: { titre: string; liste: { dates: string; titre: string; organisme: { nom: string; url: string }; stack?: string; texte: string; points?: (string | { titre: string; sous: string[] })[] }[] };
  competences: { titre: string; liste: { nom: string; valeurs: string }[] };
  contact: { titre: string; texte: string };
  visuels: { phrase: { mots: string; qui: 'personnage' | 'narrateur' }[]; sources: { sites: { titre: string; genre: Brut; autreGenre?: string; tome: Brut; langue: Brut }[]; principal: number; champs: string[] }; etapes: string[]; chat: string[] };
}
