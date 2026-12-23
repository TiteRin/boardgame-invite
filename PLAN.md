# Plan : Soirée jeux 🎲

Chaque étape se termine par une version **déployée** qui marche. Coche au fur et à mesure.
Les encadrés « 💬 À discuter » sont les moments où revenir me voir pour décider de la suite.

## Choix de stack (proposition)

| Brique | Choix | Pourquoi |
|---|---|---|
| Front + back | **TanStack Start** (React, Router, server functions) | Un seul projet, pas d'API séparée à écrire |
| Style | **Tailwind 4** | Inclus dans le template TanStack |
| Hébergement | **Cloudflare Workers** (gratuit) | Pas de mise en veille, adaptateur officiel dans le CLI TanStack |
| Base de données | **Cloudflare D1** (SQLite, gratuit) | Même hébergeur, zéro serveur à gérer |
| ORM / migrations | **Drizzle** | Typé, migrations SQL lisibles, supporte D1 |
| CI/CD | **GitHub Actions** → `wrangler deploy` | Déploiement à chaque push sur `main` |

Pourquoi pas MariaDB : les hébergeurs MariaDB/MySQL gratuits sont rares et limités, et il faudrait
héberger l'appli ailleurs. Si tu tiens à MariaDB : Vercel ou Netlify pour l'appli + Aiven (MySQL gratuit)
pour la base. Drizzle supporte les deux, donc le reste du plan ne change presque pas.

> ✅ **Décidé (22/12/2026) :** Cloudflare Workers + D1.

---

## Étape 0 : « Hello world » déployé automatiquement (≈ 1 h) ✅

Le but : avoir la CI/CD **avant** d'écrire la moindre fonctionnalité.

- [x] Créer le projet dans le dossier actuel :
      `npx @tanstack/cli@latest create boardgame-invite --target-dir . --force --framework React --deployment cloudflare --no-examples`
- [x] `npm run dev` → la page d'accueil s'affiche sur http://localhost:3000
- [x] Créer un compte Cloudflare, puis `npx wrangler login`
- [x] Premier déploiement à la main : `npx wrangler deploy` (après `npm run build`) → noter l'URL `*.workers.dev`
- [x] Pousser le repo sur GitHub
- [x] Créer un token API Cloudflare (modèle « Edit Cloudflare Workers ») + récupérer l'Account ID
- [x] Les ajouter dans GitHub → Settings → Secrets : `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`
- [x] Écrire `.github/workflows/deploy.yml` : sur push `main` → `npm ci` → `npm run build` → action `cloudflare/wrangler-action`
- [x] Modifier le texte de la page d'accueil, pousser, vérifier que le site en ligne change

✅ Fini quand : un `git push` met le site à jour tout seul.

> ✅ **Décidé :** vérification des types (`tsc --noEmit`) dans la CI avant le deploy. Pas de preview par PR pour l'instant.

---

## Étape 1 : Base de données (≈ 1 h 30) ✅

- [x] `npx wrangler d1 create boardgame-invite` → copier le binding dans `wrangler.jsonc` (nom : `DB`)
- [x] Installer Drizzle : `npm i drizzle-orm` et `npm i -D drizzle-kit`
- [x] Écrire le schéma `src/db/schema.ts` :
  - `events` : `id` (public), `adminToken` (secret, unique), `title`, `createdAt`
  - `games` : `id`, `eventId` → events (`onDelete: 'cascade'`), `name`, `minPlayers`, `maxPlayers`, `duration` (min), `description`
  - `game_links` : `id`, `gameId` → games (`onDelete: 'cascade'`), `category` (`rules` | `tutorial` | `other`), `url`, `label` (optionnel), `position`
- [x] Générer la migration : `npx drizzle-kit generate`
- [x] L'appliquer en local : `npx wrangler d1 migrations apply boardgame-invite --local`
- [x] Ajouter à la CI : `wrangler d1 migrations apply boardgame-invite --remote` **avant** le deploy

✅ Fini quand : la table existe en local et en ligne (`wrangler d1 execute ... --command "select * from games"`).

> ✅ **Décidé :** table `game_links`. La catégorie (règles / tuto / autre) est choisie par l'admin ;
> le type d'affichage (vidéo / PDF / page) est déduit, pas saisi. Les métadonnées viennent à l'étape 3b.

---

## Étape 2 : Créer une soirée + lien admin (≈ 2 h)

Modèle sans comptes, façon Framadate : l'admin garde un lien secret, les amis reçoivent un lien public.

- [ ] Installer Vitest (config séparée `vitest.config.ts`), script `npm test`, étape `npm test` dans la CI
- [ ] TDD : `src/lib/event-input.ts` (validation du titre + génération des ids) piloté par `event-input.test.ts`
- [ ] Route `/` : formulaire « titre de la soirée »
- [ ] Server function `createEvent` : génère `id` court + `adminToken` (`crypto.randomUUID()`), insère, renvoie le token
- [ ] Redirection vers `/admin/$token`
- [ ] Route `/admin/$token` : loader qui charge la soirée par token (404 sinon)
- [ ] Afficher le lien public `/e/$id` avec un bouton « Copier »
- [ ] Message clair : « garde cette page en favori, c'est ton seul accès »
- [ ] « Mes soirées » : enregistrer `{ id, adminToken, title }` dans `localStorage` à la création, les lister sur `/`
- [ ] Ouvrir un lien admin absent de « Mes soirées » l'y ajoute (ex. lien reçu sur un autre appareil)
- [ ] Bouton pour retirer une soirée de « Mes soirées » (ne la supprime pas en base)

✅ Fini quand : on crée une soirée en ligne et on retombe dessus via le lien admin.

> ✅ **Décidé :** lien admin secret + liste « Mes soirées » en `localStorage`. Envoi du lien par mail envisageable plus tard (colonne `email`).

---

## Étape 3 : Ajouter des jeux (≈ 2–3 h)

- [ ] Formulaire sur la page admin : nom, joueurs min/max, durée, description + liste de liens répétable (catégorie, URL, libellé)
- [ ] Server function `addGame({ token, ...jeu })` : retrouver la soirée **par le token**, jamais par un id envoyé par le client
- [ ] Validation côté serveur : champs obligatoires, nombres positifs, **URLs en http(s) uniquement** (un lien `javascript:` dans un `<a href>` = faille XSS)
- [ ] Afficher la liste des jeux sous le formulaire, rafraîchir après ajout (`router.invalidate()`)
- [ ] Modifier / supprimer un jeu

✅ Fini quand : l'admin gère sa liste de jeux en ligne.

> ✅ **Décidé (23/12/2026) :** Zod, adopté dès l'étape 2. Schémas partagés client/serveur, passés directement à `.validator()`.
>
> 💬 **À discuter :** pré-remplir les infos depuis BoardGameGeek ?

---

## Étape 3b : Aperçus de liens (≈ 2–3 h)

Affichage selon le type de lien, sans rien saisir de plus côté admin.

- [ ] Version simple, **côté client**, déduite de l'URL :
  - YouTube / Vimeo → miniature + bouton ▶, l'iframe ne se charge qu'au clic (`youtube-nocookie.com`)
  - URL en `.pdf` → icône PDF
  - sinon → icône page web + nom de domaine
- [ ] Version enrichie, **côté serveur à l'enregistrement** du lien : le Worker récupère la page,
      lit `Content-Type` (détecte les PDF sans `.pdf`) et les balises Open Graph (`og:title`, `og:image`)
- [ ] Migration : ajouter `title`, `imageUrl`, `mediaType` à `game_links`
- [ ] Garde-fous du fetch serveur : timeout, taille max, ne jamais faire planter l'enregistrement si l'aperçu échoue

> 💬 **À discuter :** rafraîchir les métadonnées périodiquement ou seulement à l'enregistrement ?

---

## Étape 4 : Page publique pour les amis (≈ 1 h 30)

- [ ] Route `/e/$id` : titre + liste des jeux en lecture seule
- [ ] Vérifier que le `adminToken` n'est **jamais** renvoyé au client sur cette page
- [ ] Composant `GameCard` partagé entre page admin et page publique
- [ ] Mise en page mobile (les amis ouvriront le lien sur leur téléphone)
- [ ] Balises `<title>` / Open Graph pour un joli aperçu dans WhatsApp, Signal, etc.

✅ Fini quand : tu envoies le lien à un ami et il voit les jeux.

🎉 **C'est le MVP.** Tout ce qui suit est optionnel.

---

## Étape 5 : Liens complémentaires (≈ 1 h)

En attendant les vraies fonctionnalités, l'admin peut coller des liens externes (Framadate, liste de courses…).

- [ ] Table `event_links` (`eventId`, `label`, `url`) ou colonne texte
- [ ] Ajout/suppression côté admin, affichage côté public

---

## Étapes suivantes (à concevoir ensemble)

Chaque fonctionnalité = une étape, avec une discussion avant de coder.

### 6. « Ça m'intéresse » par jeu
> 💬 Identification des amis : juste un prénom (stocké en localStorage) ? Peut-on modifier son choix ? Oui / Non / Peut-être ?

### 7. Proposer des dates + vote (façon Framadate)
> 💬 Créneaux date seule ou date + heure ? Vote oui/non/si besoin ? L'admin clôture et choisit la date ?

### 8. Qui ramène quoi (façon WhoBrings)
> 💬 Liste fixe définie par l'admin ou libre ? Quantités ? Un même objet ramené par plusieurs personnes ?

### Idées en vrac
- Chargement automatique via BoardGameGeek s’il y a une API
- Notifications (mail) quand un ami répond
- Export de la date en `.ics` (calendrier)
- Plusieurs soirées réutilisant la même liste de jeux (« ma ludothèque »)

---

## Comment travailler avec moi

- Au début d'une étape : « on attaque l'étape N » → on tranche les points 💬 ensemble avant que tu codes.
- Bloqué·e : colle l'erreur + le fichier concerné, je t'explique la cause plutôt que de réécrire le code.
- En fin d'étape : demande-moi une relecture de ton diff (`git diff`).
