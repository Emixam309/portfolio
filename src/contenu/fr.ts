import type { Contenu } from './types';

export const fr: Contenu = {
  langue: 'fr',
  locale: 'fr_FR',
  image: '/og.png',
  autreLangue: { code: 'en', nom: 'English', chemin: '/en/' },
  meta: {
    titre: 'Maxime Croisier, Full-Stack Software Engineer',
    description:
      'Développeur full-stack TypeScript, NestJS, GraphQL et React, quatre ans d’expérience, habitué au développement assisté par agents IA. Lille, Calais, Boulogne-sur-Mer ou télétravail.',
  },
  nom: 'Maxime Croisier',
  accroche: 'Full-Stack Software Engineer',
  technos: 'TypeScript, NestJS, GraphQL, React',
  recherche: 'Je cherche un poste de développeur à Lille, Calais, Boulogne-sur-Mer ou en télétravail.',
  nav: { projets: 'Projets', parcours: 'Parcours', competences: 'Compétences', contact: 'Contact' },
  actions: {
    cv: 'Télécharger mon CV (PDF)',
    email: 'E-mail',
    copier: 'Copier l’adresse',
    copie: 'Adresse copiée',
    echec: 'Copie impossible',
    contenu: 'Aller au contenu',
    theme: 'Changer de thème (clair ou sombre)',
  },
  apropos: {
    titre: 'À propos',
    texte:
      'Je développe des applications web, du back-end à l’interface, depuis quatre ans : trois ans d’alternance, puis un an de CDD sur une plateforme SaaS. Je sais aussi travailler avec des agents IA pour concevoir, coder, tester et documenter. Chez moi, j’héberge mes propres services et ma chaîne de déploiement.',
  },
  projets: {
    titre: 'Projets personnels',
    libelles: {
      probleme: 'Le problème',
      construit: 'Ce que j’ai construit',
      choix: 'Un choix technique',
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
        lien: { texte: 'Dépôt GitHub', url: 'https://github.com/Emixam309/fullcast-audiobook' },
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
        resume:
          'Parti de Jellyfin, mon serveur héberge aujourd’hui une cinquantaine de conteneurs, une forge Git avec sa CI et une authentification unique. Un commit lance les tests, construit l’image et met l’application à jour. Les services publics passent par plusieurs filtres, les autres restent sur le réseau local.',
      },
      {
        id: 'bot-discord',
        titre: 'Un bot Discord pour mes amis',
        stack: 'TypeScript, discord.js, Redis, Ollama, Vitest, Docker',
        visuel: 'chat',
        resume:
          'Un bot pour le serveur Discord de mes amis, commencé en 2021. En 2026, j’y ai testé un LLM local dans une discussion à plusieurs : il attendait que chacun ait fini d’écrire et gardait une mémoire dans Redis. Comme il inventait parfois des répliques à la place des autres, un filtre testé les coupait avant l’envoi.',
      },
    ],
  },
  parcours: {
    titre: 'Parcours',
    liste: [
      {
        dates: 'Janv. 2026 – janv. 2027',
        titre: 'Développeur backend en CDD',
        organisme: { nom: 'ISKERA', url: 'https://iskera.com/' },
        stack: 'TypeScript, NestJS, GraphQL, MongoDB, Redis, React',
        texte: 'Sur une plateforme SaaS de GRC (gouvernance, risques et conformité), j’ai\u00a0:',
        points: [
          {
            titre: 'Conçu et développé un module de signature électronique avec DocuSign',
            sous: [
              'Module générique\u00a0: chaque client fait signer ses propres documents, sans développement spécifique',
              'Suivi de l’avancement par signataire',
              'Envoi automatique du document signé aux destinataires',
            ],
          },
          'Créé des journaux d’audit',
          'Rendu les notifications disponibles en 6 langues',
          'Assuré la maintenance et les évolutions de la plateforme',
          'Développé avec des agents IA, de la conception à la documentation',
        ],
      },
      {
        dates: 'Oct. 2022 – août 2025',
        titre: 'Développeur en alternance',
        organisme: { nom: 'Pocket Result', url: 'https://pocketresult.com/' },
        stack: 'React, Redux, TypeScript, NestJS, GraphQL, MongoDB',
        texte: 'Sur une application de gestion d’affaires et de travaux, pour un grand compte, j’ai\u00a0:',
        points: [
          {
            titre: 'Développé l’essentiel du front-end React',
            sous: [
              'Suivi des dossiers\u00a0: délais, retards, tableau filtrable avec export Excel',
              'Planning de travaux',
              'Tableaux de bord\u00a0: carte, diagramme de Gantt et indicateurs',
            ],
          },
          {
            titre: 'Développé les principaux modules du back-end NestJS',
            sous: [
              'Gestion documentaire et droits d’accès par profil et par dossier',
              'Envoi d’e-mails métier',
            ],
          },
          'Contribué aux exports PDF, Word et Excel',
        ],
      },
      {
        dates: '2023 – 2025',
        titre: 'Master Ingénierie du logiciel libre',
        organisme: { nom: 'Université du Littoral Côte d’Opale', url: 'https://www.univ-littoral.fr/' },
        texte:
          'À Calais, en alternance. Développement web et mobile, design patterns, méthodes agiles et DevOps, autour du logiciel libre.',
      },
    ],
  },
  competences: {
    titre: 'Compétences',
    liste: [
      { nom: 'IA', valeurs: 'Agents (Claude Code), workflows et automatisation' },
      { nom: 'Backend', valeurs: 'Node.js, NestJS, GraphQL, API REST, MongoDB, SQL, Redis, Python' },
      { nom: 'Frontend', valeurs: 'TypeScript, React, HTML, CSS' },
      { nom: 'Outils et DevOps', valeurs: 'Git, Docker, Jest, GitHub Actions, GitLab CI' },
      { nom: 'Auto-hébergement', valeurs: 'Unraid, Proxmox, Caddy, Authentik, Gitea, CrowdSec' },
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
