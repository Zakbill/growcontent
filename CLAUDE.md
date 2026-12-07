# GrowContent Studio

> Mémoire du projet. Claude la met à jour en fin de session. Les règles communes sont dans le CLAUDE.md global du labo.

## En une phrase

Studio web qui guide une créatrice de contenu non technique (branding, DA, effets, préparation vidéo, publication) et génère les messages à coller dans Claude ou Claude Code. Réplique en Next.js du SaaS GroWithCarlita, d'après le PRD du 7 déc. 2026.

## Fiche

- **Identifiant** : `growcontent`
- **Entité** : GroWithCarlita
- **Statut** : test
- **Repo** : https://github.com/Zakbill/growcontent (public depuis le 7 déc. 2026, demande de Zak, pour qu’un autre Claude le clone ; ne jamais y mettre de clé)
- **URL** : https://growcontent.zakbventures.com (public depuis le 7 déc. 2026, noindex)
- **Messagerie** : aucune
- **Base** : aucune pour l'instant (données fictives dans `src/mock/`, état dans le localStorage du navigateur, clé `gwc_studio2`)
- **Critère d'abandon** : à définir

## Stack

- Next.js 15 (App Router, `output: standalone`), TypeScript, Tailwind 4, briques shadcn/ui (`src/components/ui`), icônes lucide, police Inter (`@fontsource-variable/inter`, aucune requête Google à l'exécution).
- Tout est côté client : aucune API, aucune clé (`.env.example` vide).
- Déploiement : image construite sur le VPS (`docker build -t growcontent:latest .`), service Coolify `18xlg04ry0oijluhclmmxooe` (projet Coolify `growcontent`, `4p2tw8ddeucp0q1mnzq8timn`), route Traefik `deploy/traefik-growcontent.yaml` copiée dans `coolify-proxy:/traefik/dynamic/` (route publique, sans tinyauth). Redéployer : `deploy/deploy.sh`.
- Pas de Node sur l'hôte : tout passe par Docker, ex. `docker run --rm -u $(id -u):$(id -g) -e HOME=/tmp -v $PWD:/app -w /app node:22-slim npx next build`.

## Organisation du code

- `src/types/studio.ts` : le modèle de données (objet unique `StudioState`, PRD §10.1).
- `src/mock/` : toutes les données fictives et listes d'options (quiz, profils de branding, palettes, polices, 51 effets, options vidéo/publication/idées, onboarding, valeurs par défaut, code de connexion de démo). C'est ce dossier qu'on remplacera par Supabase.
- `src/lib/` : logique pure. `store.tsx` (état + localStorage + session simulée : seul point à changer pour brancher une base), `messages.ts` (tous les templates de messages), `quiz.ts` (scoring), `colors.ts` (générateur de palettes, contrastes), `charte.ts` (charte 7 pages HTML), `cover.ts` (couverture PNG 1080×1920), `plan.ts` (plan sur mesure de l'onboarding), `fonts.ts`, `browser.ts`.
- `src/components/studio/` : cadre (barre latérale, progression), mascotte animée, briques (cartes, chips, blocs « Copier »), aperçu DA, démos d'effets.
- `src/app/` : `/connexion` (code e-mail simulé, code `123456` affiché), `/bienvenue` (onboarding avec Cerise), et les 8 onglets dans `(studio)/` : `/`, `/branding`, `/da`, `/effets`, `/video`, `/publier`, `/idees`, `/guide`. `/?t=N` ouvre l'onglet N.
- `scripts/verifier.ts` : vérifie la logique contre les critères d'acceptation du PRD (`npx tsx scripts/verifier.ts`, 28 contrôles OK le 2026-12-07).

## Décisions

- 2026-12-07 : fonds « premium » : dégradé mesh animé aux couleurs de la palette + grain fin (classes `.mesh`, `.mesh-light`, `.grain`, `.grain-layer` dans `globals.css`) sur les démos d'effets et les 3 écrans du téléphone ; carte « Mes styles enregistrés » rangée dans la colonne de gauche de Ta DA. Zak fait lui-même les tests en navigateur : seulement build + mise en ligne.
- 2026-12-07 : refonte de Ta DA (demande de Zak : « vrai espace de création artistique ») : 12 palettes en grands blocs (6 du PRD + 6 tendance 2026), 8 polices Google tendance 2026 auto-hébergées via @fontsource (Instrument Serif, Anton, Space Grotesk, Caveat, Fraunces, Unbounded, Syne, Bricolage Grotesque) avec police de titre + police de texte (`font2`) et 6 duos, aperçu téléphone réaliste (Reel / couverture / carrousel, animé selon palette, polices, sous-titres, rythme et effets), page `/charte` « Ma charte graphique » imprimable en PDF, démos d'effets sur fond « vidéo » animé. Écart assumé avec le PRD : les polices système de l'original sont remplacées.
- 2026-12-07 : site ouvert au public, sans la connexion tinyauth du labo (accord écrit de Zak), pour que Carla puisse tester. Aucune donnée ni clé côté serveur ; noindex gardé.
- 2026-12-07 : onboarding guidé ajouté (demande de Zak) : prénom + 5 questions posées par la mascotte (objectif, plateformes, niveau en montage, usage de Claude, temps par semaine), écran « Je prépare ton studio sur mesure… », carte « Ton plan sur mesure » sur l'Accueil (règles simples dans `src/mock/onboarding.ts` et `src/lib/plan.ts`), bouton « Refaire l'onboarding ». Options reprises du message de Zak (objectif, plateformes, niveau, usage de Claude) ; durées par semaine proposées par Claude.
- 2026-12-07 : un onglet = une route (et non une page unique comme l'original), pour un code découpé proprement.
- 2026-12-07 : style de la maquette v2 validée (Inter, fond #F4F3F1, halo pastel, boutons noirs, cartes 28 px) avec la cerise #6B0B0C en accent, à la place de la police Onest du PRD.
- 2026-12-07 : pas de base de données ni de clé : tout en mock + localStorage, à la demande de Zak.

## État actuel

- Les 8 onglets fonctionnent avec la logique du PRD : quiz et scoring, carte résultat, charte 7 pages (aperçu + téléchargement), base, styles enregistrés, palettes + couleurs perso + générateur, police importée ou Google, aperçu en direct, modes Claude / Claude Code (CLAUDE.md + SKILL.md), effets (démos animées, filtres, emoji, trouvailles), message de montage vidéo / carrousel, accroches, correction, ajustements, checklist, couverture PNG, légende, déclinaisons, idées, script, guide.
- Écarts connus avec le PRD : le tableau des effets du PRD en liste 51 (et non 52) ; les descriptions courtes des effets et les définitions du lexique ont été réécrites (les textes d'origine n'étaient pas dans le PRD) ; certaines démos d'effets sont génériques.
- Pas de vérification visuelle faite (aucun outil de capture installé sur le labo). Tests en navigateur simulé (jsdom, React en mode production) : `.e2e/` (non versionné), toutes les pages s'affichent sans erreur.

## Prochaines étapes

1. Zak (et Carla) testent le parcours sur https://growcontent.zakbventures.com et listent les retours.
2. Reprendre les vrais textes de l'original (descriptions d'effets, lexique).
3. Brancher Supabase (schéma `growcontent`) à la place du localStorage et des mocks quand le parcours est validé.
