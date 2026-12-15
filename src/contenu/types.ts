/** Structure d'une langue. Un passage « [[...]] » s'affiche comme un TODO visible. */
export interface Projet {
  id: string;
  titre: string;
  stack: string;
  probleme: string;
  construit: string;
  choix: string;
  autrement?: string;
  visuel: 'voix' | 'chaine' | 'chat';
  lien?: { texte: string; url: string };
  noteLien?: string;
}

export interface Contenu {
  langue: string;
  locale: string;
  /** Image de partage, dans public/. */
  image: string;
  autreLangue: { code: string; nom: string; chemin: string };
  meta: { titre: string; description: string };
  nom: string;
  accroche: string;
  disponibilite: string;
  nav: { projets: string; parcours: string; competences: string; contact: string };
  actions: { cv: string; email: string; copier: string; copie: string; echec: string; pause: string; reprendre: string; contenu: string };
  apropos: { titre: string; texte: string };
  projets: { titre: string; libelles: { probleme: string; construit: string; choix: string; autrement: string }; liste: Projet[] };
  parcours: { titre: string; liste: { dates: string; titre: string; organisme: { nom: string; url: string }; texte: string }[] };
  competences: { titre: string; liste: { nom: string; valeurs: string }[] };
  contact: { titre: string; texte: string };
  visuels: { phrase: { mots: string; qui: 'personnage' | 'narrateur' }[]; etapes: string[]; chat: string[] };
}
