import type { Contenu } from './types';

export const fr: Contenu = {
  langue: 'fr',
  locale: 'fr_FR',
  image: '/og.png',
  autreLangue: { code: 'en', nom: 'English', chemin: '/en/' },
  meta: {
    titre: 'Maxime Croisier, développeur logiciel et IA agentique',
    description:
      'Développeur TypeScript, NestJS, GraphQL et React, spécialisé dans le développement assisté par agents IA. Lille, Calais, Boulogne-sur-Mer ou télétravail.',
  },
  nom: 'Maxime Croisier',
  accroche: 'Développeur logiciel · IA\u00a0agentique',
  lieux: 'Lille, Calais, Boulogne-sur-Mer ou télétravail.',
  nav: { projets: 'Projets', parcours: 'Parcours', competences: 'Compétences', contact: 'Contact' },
  actions: {
    cv: 'Télécharger mon CV (PDF)',
    email: 'E-mail',
    copier: 'Copier l’adresse',
    copie: 'Adresse copiée',
    echec: 'Copie impossible',
    pause: 'Arrêter les animations',
    reprendre: 'Relancer les animations',
    contenu: 'Aller au contenu',
  },
  apropos: {
    titre: 'À propos',
    texte:
      'Je développe des applications web, du back-end à l’interface. Après trois ans d’alternance et un an de CDD sur une plateforme SaaS, je cherche une équipe qui utilise l’IA. Je travaille avec des agents pour concevoir, coder, tester et documenter. Chez moi, j’héberge mes propres services et ma chaîne de déploiement.',
  },
  projets: {
    titre: 'Projets',
    libelles: {
      probleme: 'Le problème',
      construit: 'Ce que j’ai construit',
      choix: 'Un choix technique',
      autrement: 'Ce que je referais autrement',
    },
    liste: [
      {
        id: 'livres-audio',
        titre: 'Des livres audio joués, pas seulement lus',
        stack: 'Python, agents Claude, synthèse vocale locale sur GPU, Docker',
        visuel: 'voix',
        probleme:
          'J’aime les livres audio vivants, joués et pas simplement lus. L’idée m’est venue en écoutant une version anglaise de Harry Potter jouée par toute une distribution d’acteurs. Je voulais la même chose à partir d’un simple EPUB.',
        construit:
          'Une chaîne où des agents analysent le roman : ils résument l’histoire, repèrent qui parle et avec quelle émotion. Un script vérifie que le texte annoté est identique à l’original, puis les voix sont générées en local.',
        choix:
          'L’analyse ne dépend pas des voix disponibles. Je peux changer une voix sans refaire l’annotation, et seuls les passages concernés sont régénérés. Les résumés gardent le fil d’un tome à l’autre.',
        autrement:
          'Poser une structure propre dès le départ. Le projet a commencé comme un brouillon et je prévois de le réécrire avant de publier le code.',
        noteLien: 'Code publié après la réécriture.',
      },
      {
        id: 'bibliotheque-mangas',
        titre: 'Une bibliothèque de mangas, plusieurs sources',
        stack: 'Python, FastAPI, React, PostgreSQL (pgvector), Celery, Redis, LLM local, MCP',
        visuel: 'sources',
        probleme:
          'Chaque site de mangas a sa façon de décrire une œuvre : titres, langues, numéros, tags. La même peut donc apparaître plusieurs fois sous des noms différents. Je ne connaissais aucun programme qui faisait ce dont j’avais besoin.',
        construit:
          'Une application qui consulte plusieurs sites, met leurs métadonnées au même format et regroupe les versions d’une même œuvre, quelle que soit la langue. Elle recommande ensuite des lectures selon mes goûts, grâce à des embeddings.',
        choix:
          'Un agent IA aide à corriger le catalogue, mais il ne modifie rien lui-même. Il propose un plan d’actions prédéfinies, je vois l’avant/après, puis je valide. Il fonctionne avec un LLM local, ou avec Claude Code par MCP pour les gros lots.',
        noteLien: 'Projet privé, code non publié.',
      },
      {
        id: 'homelab',
        titre: 'Mon homelab, du commit au déploiement',
        stack: 'Unraid, Docker Compose, Gitea Actions, Caddy, Authentik, CrowdSec',
        visuel: 'chaine',
        probleme:
          'Tout a commencé avec Jellyfin : je voulais mon propre serveur multimédia. J’y ai ensuite hébergé mes projets, et il me fallait un moyen simple de les tester et de les déployer.',
        construit:
          'Une cinquantaine de conteneurs, une forge Git avec sa CI, une authentification unique et un reverse proxy compilé sur mesure. Un commit lance les tests, construit l’image et met l’application à jour.',
        choix:
          'Deux niveaux d’exposition : les services publics passent par plusieurs filtres, les autres restent sur le réseau local. Laisser un service ouvert au monde entier sans raison est un risque inutile.',
        autrement:
          'Sécuriser plus tôt. J’ai longtemps laissé ouverts des services que j’aurais pu protéger bien avant.',
      },
      {
        id: 'bot-discord',
        titre: 'Tavern Braves, un bot Discord',
        stack: 'TypeScript, discord.js, Redis, Ollama, Vitest, Docker',
        visuel: 'chat',
        probleme:
          'Un bot pour le serveur Discord de mes amis, commencé en 2021. En 2026, il m’a servi de terrain d’essai : faire participer un LLM à une discussion à plusieurs.',
        construit:
          'Des réponses automatiques, un oracle, des vidéos et un recueil d’avis. Puis un module IA expérimental qui suivait la discussion, attendait que chacun ait fini d’écrire et gardait une mémoire dans Redis. Des commandes d’administration permettaient de la consulter, de la corriger ou de l’effacer.',
        choix:
          'Le modèle tournait en local avec Ollama, derrière une API compatible OpenAI : en changer revenait à modifier un réglage. Comme il inventait parfois des répliques à la place des autres, un filtre testé les coupait avant l’envoi.',
      },
    ],
  },
  parcours: {
    titre: 'Parcours',
    liste: [
      {
        dates: 'Janv. 2026 – janv. 2027',
        titre: 'Développeur en CDD',
        organisme: { nom: 'ISKERA', url: 'https://iskera.com/' },
        texte:
          'Plateforme SaaS de gouvernance, risques et conformité. Signature électronique de bout en bout, journaux d’audit, notifications en 6 langues. Développement assisté par agents IA, de la conception à la documentation.',
      },
      {
        dates: 'Oct. 2022 – août 2025',
        titre: 'Développeur en alternance',
        organisme: { nom: 'Pocket Result', url: 'https://pocketresult.com/' },
        texte: 'Application de gestion d’affaires et de travaux, tableaux de bord, exports PDF, Word et Excel.',
      },
      {
        dates: '2023 – 2025',
        titre: 'Master Ingénierie du logiciel libre',
        organisme: { nom: 'Université du Littoral Côte d’Opale', url: 'https://www.univ-littoral.fr/' },
        texte: 'À Calais, en alternance.',
      },
    ],
  },
  competences: {
    titre: 'Compétences',
    liste: [
      { nom: 'IA', valeurs: 'Agents (Claude Code), workflows et automatisation, LLM locaux (Ollama)' },
      { nom: 'Backend', valeurs: 'Node.js, NestJS, GraphQL, API REST, MongoDB, SQL, Redis. Notions de Python, C# et Java' },
      { nom: 'Frontend', valeurs: 'TypeScript, React, HTML, CSS' },
      { nom: 'Outils et DevOps', valeurs: 'Git, Docker, Jest, GitHub Actions, GitLab CI' },
      { nom: 'Auto-hébergement', valeurs: 'Unraid, Caddy, Authentik, Gitea, CrowdSec' },
    ],
  },
  contact: { titre: 'Contact', texte: 'Un poste, une question ? Écrivez-moi.' },
  visuels: {
    phrase: [
      { mots: '« Encore un chapitre ! »', qui: 'personnage' },
      { mots: 'supplia-t-il.', qui: 'narrateur' },
    ],
    sources: {
      sites: [
        { titre: 'Land of the Lustrous', genre: ['', '', 'Fantasy'], autreGenre: 'Action', tome: ['Vol. ', '3', ''], langue: ['', 'EN', 'GLISH'] },
        { titre: 'L’Ère des Cristaux', genre: ['', 'Fantaisie', ''], tome: ['T0', '3', ''], langue: ['', 'FR', 'ANÇAIS'] },
      ],
      principal: 1,
      champs: ['Genre', 'Tome', 'Langues'],
    },
    etapes: ['Commit', 'Tests', 'Image', 'En ligne'],
    chat: ['/oracle Ça va compiler ?', 'Je suis formel : Oui !'],
  },
};
