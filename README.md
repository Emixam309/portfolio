# Portfolio de Maxime Croisier

Site statique d'une page, construit avec [Astro](https://astro.build). Les choix sont résumés dans [docs/decisions.md](docs/decisions.md).

## Installation

Il faut Node.js 22.12 ou plus récent.

```sh
npm ci
npm run dev       # http://localhost:4321, avec un sélecteur de style en bas de page
npm run build     # vérifie les types et construit dist/
npm run preview   # sert dist/
```

| Commande | Rôle |
|---|---|
| `npm run todo` | liste les textes à compléter |
| `npm run fuites` | cherche téléphones, clés et termes privés dans les fichiers, `dist/` et l'historique Git |
| `npm run verif` | teste `dist/` dans Chrome : accessibilité, mobile, clavier, animations |
| `npm run og` | recrée l'image de partage (après un `build`), puis relancer `build` |

Pour `npm run fuites`, créer un fichier `.fuites-locales` avec un terme interdit par ligne. Git l'ignore.

## Modifier le site

- **Textes :** `src/contenu/fr.ts`. Un passage `[[...]]` s'affiche comme un TODO.
- **Liens, CV et style :** `src/config.ts`. Pour le CV, déposer un PDF **sans téléphone ni adresse** dans `public/` et renseigner `cv`.
- **Anglais :** créer `src/contenu/en.ts`, l'ajouter à `src/contenu/index.ts`, puis créer `src/pages/en/index.astro`. Ajouter alors un lien entre les langues et les balises `hreflang`.

## Mise en ligne sur OVH

1. Dans l'espace client, activer l'hébergement gratuit du domaine, puis le SFTP (onglet FTP-SSH). Vérifier que le certificat SSL est disponible et actif.
2. Récupérer la clé publique du serveur avec `ssh-keyscan <serveur SFTP>`. Elle permet de vérifier que l'envoi se fait bien vers OVH.
3. Sur GitHub, dans *Settings > Secrets and variables > Actions*, ajouter les secrets `OVH_HOST`, `OVH_USERNAME`, `OVH_PASSWORD` et `OVH_HOST_KEY`, puis la variable `OVH_DEPLOY` avec la valeur `true`.
4. Chaque push sur `main` construit, vérifie et envoie le site. **L'envoi remplace tout le contenu de `www/`.** Il est refusé tant qu'il reste un TODO.
5. Quand `https://croisier.eu` répond, décommenter la redirection HTTPS dans `public/.htaccess`.

Pour un envoi manuel, lancer `npm run build` et copier le contenu de `dist/` dans `www/` avec FileZilla, sans oublier `.htaccess`.

## Docker

```sh
docker compose up -d --build      # http://localhost:8088, ou PORT=9000 docker compose up -d --build
```

Le conteneur sert le site en HTTP : le HTTPS est à gérer par un reverse proxy placé devant. Exemple avec Caddy :

```caddyfile
croisier.eu {
	reverse_proxy <ip-du-serveur>:8088
}
www.croisier.eu {
	redir https://croisier.eu{uri} permanent
}
```

## DNS

| | DNS OVH | DNS Cloudflare |
|---|---|---|
| **Pour** | Déjà en place, rien à migrer. Le plus simple avec l'hébergement OVH. | Masque l'IP du serveur, ajoute cache et protection. Utile si le site est auto-hébergé. |
| **Contre** | En auto-hébergement, l'IP du serveur est publique. | Changement de serveurs DNS, un intermédiaire de plus. |
| **À faire** | Hébergement OVH : enregistrements `A` et `www` vers l'hébergement. Auto-hébergement : `A` vers l'IP publique, ou DynHost si elle change. | Ajouter le domaine, **recopier tous les enregistrements, surtout `MX` et `TXT` (e-mail)**, puis remplacer les serveurs DNS chez OVH. Créer un `A` « proxifié » et choisir le mode SSL *Full (strict)*. |

**Conseil :** garder le DNS OVH tant que le site est chez OVH, passer à Cloudflare s'il est auto-hébergé.
