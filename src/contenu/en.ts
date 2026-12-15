import type { Contenu } from './types';

export const en: Contenu = {
  langue: 'en',
  locale: 'en_GB',
  image: '/og-en.png',
  autreLangue: { code: 'fr', nom: 'Français', chemin: '/' },
  meta: {
    titre: 'Maxime Croisier, software developer and agentic AI',
    description:
      'TypeScript, NestJS, GraphQL and React developer focused on AI-agent-assisted development. Based in northern France (Lille, Calais, Boulogne-sur-Mer) or remote.',
  },
  nom: 'Maxime Croisier',
  accroche: 'Software developer · Agentic\u00a0AI',
  lieux: 'Lille, Calais, Boulogne-sur-Mer (France) or remote.',
  nav: { projets: 'Projects', parcours: 'Experience', competences: 'Skills', contact: 'Contact' },
  actions: {
    cv: 'Download my CV (PDF, in French)',
    email: 'Email',
    copier: 'Copy address',
    copie: 'Address copied',
    echec: 'Could not copy',
    pause: 'Stop animations',
    reprendre: 'Resume animations',
    contenu: 'Skip to content',
  },
  apropos: {
    titre: 'About',
    texte:
      'I build web applications, from the back end to the interface. After a three-year apprenticeship and a one-year contract on a SaaS platform, I am looking for a team that uses AI. I work with agents to design, code, test and document. At home, I host my own services and deployment pipeline.',
  },
  projets: {
    titre: 'Projects',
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
          'I like lively audiobooks, performed rather than simply read. The idea came to me while listening to an English version of Harry Potter played by a full cast. I wanted the same thing from a plain EPUB.',
        construit:
          'A pipeline where agents analyse the novel: they summarise the story and work out who is speaking and with what emotion. A script checks that the annotated text matches the original, then the voices are generated locally.',
        choix:
          'The analysis does not depend on the available voices. I can change a voice without redoing the annotation, and only the affected passages are regenerated. The summaries keep track of the story from one volume to the next.',
        autrement:
          'Set up a clean structure from the start. The project began as a draft, and I plan to rewrite it before publishing the code.',
        noteLien: 'Code to be published after the rewrite.',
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
        probleme:
          'It all started with Jellyfin: I wanted my own media server. I then began hosting my projects on it, and needed a simple way to test and deploy them.',
        construit:
          'Around fifty containers, a Git forge with its own CI, single sign-on and a custom-built reverse proxy. One commit runs the tests, builds the image and updates the application.',
        choix:
          'Two levels of exposure: public services go through several filters, the others stay on the local network. Leaving a service open to the whole world for no reason is a needless risk.',
        autrement:
          'Secure things sooner. For a long time I left services open that I could have protected much earlier.',
      },
      {
        id: 'bot-discord',
        titre: 'Tavern Braves, a Discord bot',
        stack: 'TypeScript, discord.js, Redis, Ollama, Vitest, Docker',
        visuel: 'chat',
        probleme:
          'A bot for my friends’ Discord server, started in 2021. In 2026 it became my testing ground for getting an LLM to take part in a group conversation.',
        construit:
          'Automatic replies, an oracle, videos and a feedback form. Then an experimental AI module that followed the conversation, waited for everyone to finish typing and kept a memory in Redis. Admin commands made it possible to view, correct or erase that memory.',
        choix:
          'The model ran locally with Ollama, behind an OpenAI-compatible API, so switching models only meant changing a setting. Because it sometimes made up lines for other people, a tested filter cut them before sending.',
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
        texte:
          'SaaS platform for governance, risk and compliance. End-to-end electronic signature, audit logs, notifications in 6 languages. Development assisted by AI agents, from design to documentation.',
      },
      {
        dates: 'Oct 2022 – Aug 2025',
        titre: 'Apprentice developer',
        organisme: { nom: 'Pocket Result', url: 'https://pocketresult.com/' },
        texte: 'Application for managing projects and construction works, dashboards, PDF, Word and Excel exports.',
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
      { nom: 'AI', valeurs: 'Agents (Claude Code), workflows and automation, local LLMs (Ollama)' },
      { nom: 'Back end', valeurs: 'Node.js, NestJS, GraphQL, REST APIs, MongoDB, SQL, Redis. Basics of Python, C# and Java' },
      { nom: 'Front end', valeurs: 'TypeScript, React, HTML, CSS' },
      { nom: 'Tools and DevOps', valeurs: 'Git, Docker, Jest, GitHub Actions, GitLab CI' },
      { nom: 'Self-hosting', valeurs: 'Unraid, Caddy, Authentik, Gitea, CrowdSec' },
    ],
  },
  contact: { titre: 'Contact', texte: 'A job, a question? Write to me.' },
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
    chat: ['/oracle Will it compile?', 'I am positive: Yes!'],
  },
};
