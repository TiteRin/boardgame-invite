# Boardgame Invite - Votre nouvelle invitation pour des soirées jeux de société

[![Deploy](https://github.com/TiteRin/boardgame-invite/actions/workflows/deploy.yml/badge.svg)](https://github.com/TiteRin/boardgame-invite/actions/workflows/deploy.yml)


## Objectifs
À la manière d’un [Framadate](https://framadate.org/abc/fr/) ou d’un [WhoBrings](https://whobrings.com/), Boardgame Invite propose de créer une page pour inviter vos ami·es à vos soirées jeux de société, et idéalement, éviter le moment où on passe 30 minutes à expliquer des règles avant que quelqu’un ne dise "on verra avec le premier tour". 

Pas de compte, juste deux liens : 
- une page "admin" pour préparer l’invitation
- une page à partager qui regroupe toutes les informations nécessaires
- (plus tard) gérer l’organisation au sein d’une même page pour une meilleure expérience utilisateur

### Côté organisateur·trice
- Je créé mon événement (Nom, date, lieu, description)
- Je prépare le ou les jeux que je veux proposer : nom, durée, nombre de joueurs, liens vers les règles, des vidéos, etc.
- Je partage le lien invitation à mes ami·es

### Côté ami·es
- J’ouvre la page que l’on m’a envoyée
- Je vois les jeux qui sont proposés
- Je peux lire les règles ou regarder les vidéos fournies pour comprendre le jeu avant l’événement

## Plan
### MVP
- [x] Stack et CI
- [x] Base de données
- [ ] Créer une soirée (lien admin)
- [ ] Ajouter des jeux
- [ ] Aperçu des liens
- [ ] Page publique

### Mes must-have-nice-to-have
- [ ] Liens complémentaires pour l’organisation (Framadate, WhoBrings)
- [ ] Vote en page publique pour décider des jeux auxquels on va jouer
- [ ] Remplacer Framadate
- [ ] Remplacer WhoBrings
- [ ] Chargement automatique des informations des jeux
- [ ] Ludothèque
- [ ] Bouton "Save the date"
- [ ] Notifications (admin)


## Comment l’installer

En mode développement

```bash
npm install
npm run dev
```

En mode production

```bash
npm run build
```

## Stack
- [Tanstack Start](https://tanstack.com/start/latest)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vitest](https://vitest.dev/) 
- [Drizzle](https://orm.drizzle.team/) 
- [SQLite](https://sqlite.org/index.html)

Application déployée sur [Cloudflare](https://dash.cloudflare.com/)