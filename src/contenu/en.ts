import type { Contenu } from './types';

export const en: Contenu = {
  langue: 'en',
  locale: 'en_GB',
  image: '/og-en.png',
  autreLangue: { code: 'fr', nom: 'Français', chemin: '/' },
  meta: {
    titre: 'Maxime Croisier, Full-Stack Software Engineer',
    description:
      'Full-stack TypeScript, NestJS, GraphQL and React developer with four years of experience, used to AI-agent-assisted development. Based in northern France (Lille, Calais, Boulogne-sur-Mer) or remote.',
  },
  nom: 'Maxime Croisier',
  accroche: 'Full-Stack Software Engineer',
  technos: 'TypeScript, NestJS, GraphQL, React',
  recherche: 'Looking for a developer role in Lille, Calais or Boulogne-sur-Mer (France), or remote.',
  nav: { projets: 'Projects', parcours: 'Experience', competences: 'Skills', contact: 'Contact' },
  actions: {
    cv: 'Download my CV (PDF, in French)',
    email: 'Email',
    copier: 'Copy address',
    copie: 'Address copied',
    echec: 'Could not copy',
    contenu: 'Skip to content',
  },
  apropos: {
    titre: 'About',
    texte:
      'I have been building web applications, from the back end to the interface, for four years: three years of work-study, then a one-year contract on a SaaS platform. I work with AI agents to design, code, test and document. At home, I host my own services and deployment pipeline.',
  },
  projets: {
    titre: 'Personal projects',
    libelles: {
      probleme: 'The problem',
      construit: 'What I built',
      choix: 'A technical choice',
      autrement: 'What I would do differently',
    },
    liste: [
      {
        id: 'livres-audio',
        titre: 'Audiobooks that are performed, not just read',
        stack: 'Python, Claude agents, local speech synthesis on GPU, Docker',
        visuel: 'voix',
        probleme:
          'I love audiobooks that are acted out, not simply read. The idea came to me while listening to an English version of Harry Potter played by a full cast. I wanted the same thing from a plain EPUB.',
        construit:
          'A pipeline where agents analyse the novel: they summarise the story and work out who is speaking and with what emotion. A script checks that the annotated text matches the original, then the voices are generated locally.',
        choix:
          'The analysis does not depend on the available voices. I can change a voice without redoing the annotation, and only the affected passages are regenerated. The summaries keep track of the story from one volume to the next.',
        autrement:
          'Set up a clean structure from the start. The project began as a draft, and I plan to rewrite it before publishing the code.',
        lien: { texte: 'GitHub repository', url: 'https://github.com/Emixam309/fullcast-audiobook' },
      },
      {
        id: 'bibliotheque-mangas',
        titre: 'One manga library, many sources',
        stack: 'Python, FastAPI, React, PostgreSQL (pgvector), Celery, Redis, local LLM, MCP',
        visuel: 'sources',
        probleme:
          'Every manga site describes a work in its own way: titles, languages, numbering, tags. The same one can therefore show up several times under different names. I did not know of any program that did what I needed.',
        construit:
          'An application that queries several sites, converts their metadata to a single format and groups the versions of the same work, whatever the language. It then recommends what to read based on my tastes, using embeddings.',
        choix:
          'An AI agent helps correct the catalogue, but it changes nothing by itself. It proposes a plan made of predefined actions, I see the before and after, then I approve it. It runs on a local LLM, or with Claude Code over MCP for large batches.',
        noteLien: 'Private project, code not published.',
      },
      {
        id: 'homelab',
        titre: 'My homelab, from commit to deployment',
        stack: 'Unraid, Docker Compose, Gitea Actions, Caddy, Authentik, CrowdSec',
        visuel: 'chaine',
        resume:
          'It started with Jellyfin. My server now hosts around fifty containers, a Git forge with its own CI and single sign-on. One commit runs the tests, builds the image and updates the application. Public services go through several filters, the others stay on the local network.',
      },
      {
        id: 'bot-discord',
        titre: 'A Discord bot for my friends',
        stack: 'TypeScript, discord.js, Redis, Ollama, Vitest, Docker',
        visuel: 'chat',
        resume:
          'A bot for my friends’ Discord server, started in 2021. In 2026 I used it to test a local LLM in a group conversation: it waited for everyone to finish typing and kept a memory in Redis. Because it sometimes made up lines for other people, a tested filter cut them before sending.',
      },
    ],
  },
  parcours: {
    titre: 'Experience',
    liste: [
      {
        dates: 'Jan 2026 – Jan 2027',
        titre: 'Developer, fixed-term contract',
        organisme: { nom: 'ISKERA', url: 'https://iskera.com/' },
        stack: 'TypeScript, NestJS, GraphQL, MongoDB, Redis, React',
        texte:
          'On a SaaS platform for governance, risk and compliance, I integrated DocuSign end to end, created audit logs and localised notifications in 6 languages. I work with AI agents, from design to documentation.',
      },
      {
        dates: 'Oct 2022 – Aug 2025',
        titre: 'Apprentice developer',
        organisme: { nom: 'Pocket Result', url: 'https://pocketresult.com/' },
        stack: 'React, Redux, TypeScript, NestJS, GraphQL, MongoDB',
        texte:
          'I started on the React front end, then moved into the NestJS back end. Main focus: an application for managing projects and construction works, with scheduling, documents, access rights, a map and a Gantt chart. I also contributed to the PDF, Word and Excel exports.',
      },
      {
        dates: '2023 – 2025',
        titre: 'Master’s degree in Open Source Software Engineering',
        organisme: { nom: 'Université du Littoral Côte d’Opale', url: 'https://www.univ-littoral.fr/' },
        texte: 'In Calais, France, as an apprentice.',
      },
    ],
  },
  competences: {
    titre: 'Skills',
    liste: [
      { nom: 'AI', valeurs: 'Agents (Claude Code), workflows and automation' },
      { nom: 'Back end', valeurs: 'Node.js, NestJS, GraphQL, REST APIs, MongoDB, SQL, Redis, Python' },
      { nom: 'Front end', valeurs: 'TypeScript, React, HTML, CSS' },
      { nom: 'Tools and DevOps', valeurs: 'Git, Docker, Jest, GitHub Actions, GitLab CI' },
      { nom: 'Self-hosting', valeurs: 'Unraid, Proxmox, Caddy, Authentik, Gitea, CrowdSec' },
    ],
  },
  contact: { titre: 'Contact', texte: 'Hiring, or just have a question? Get in touch.' },
  visuels: {
    phrase: [
      { mots: '“One more chapter!”', qui: 'personnage' },
      { mots: 'he begged.', qui: 'narrateur' },
    ],
    sources: {
      sites: [
        { titre: 'Land of the Lustrous', genre: ['', 'Fantasy', ''], tome: ['Vol. ', '3', ''], langue: ['', 'EN', 'GLISH'] },
        { titre: 'L’Ère des Cristaux', genre: ['', '', 'Fantaisie'], autreGenre: 'Action', tome: ['T0', '3', ''], langue: ['', 'FR', 'ANÇAIS'] },
      ],
      principal: 0,
      champs: ['Genre', 'Volume', 'Languages'],
    },
    etapes: ['Commit', 'Tests', 'Image', 'Live'],
    chat: ['/oracle Will it compile?', 'Absolutely: yes!'],
  },
};
