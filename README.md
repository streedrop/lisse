# LISSE

Application web pour la ligue d'improvisation scolaire de Sherbrooke et des environs : écoles, équipes, coachs, interprètes, tournois, matchs et feuilles de match (impros, étoiles, staff).

**Attention : l'application contiendra des photos de mineurs.** Voir la section [Sécurité](#sécurité) avant de modifier quoi que ce soit.

## Technologies

- [Vite](https://vite.dev/) (JavaScript, sans framework)
- [lit-html](https://lit.dev/docs/libraries/standalone-templates/) pour les gabarits
- [Bootstrap 5](https://getbootstrap.com/) et Bootstrap Icons
- [Supabase](https://supabase.com/) : Auth (avec MFA TOTP), Postgres (avec RLS) et Storage

## Prérequis

- Node.js et npm
- Un projet Supabase

## Démarrage rapide

1. Installer les dépendances : `npm i`
2. Copier `.env.example` vers `.env` et remplir les valeurs (voir [Variables d'environnement](#variables-denvironnement))
3. Au besoin, monter la base de données et le stockage (voir [Configuration de Supabase](#configuration-de-supabase))
4. Lancer le serveur de développement : `npm run dev`

Autres commandes : `npm run build` (génère `dist/`) et `npm run preview` (prévisualise le build).

## Variables d'environnement

Toutes les variables doivent commencer par `VITE_`, sinon, Vite les ignore.

| Variable | Rôle |
| --- | --- |
| `VITE_SUPABASE_URL` | URL du projet Supabase |
| `VITE_SUPABASE_KEY` | Clé **publishable** de Supabase |
| `VITE_MFA_ENABLED` | `false` pour désactiver le MFA en développement. Toute autre valeur ou l'absence de la variable laisse le MFA actif |
| `VITE_ONLY_CURRENT_SEASON` | `false` pour afficher toutes les saisons au lieu de seulement la saison courante |

## Configuration de Supabase

### Base de données

Le dossier `database/` contient des scripts SQL pour recréer la base en cas de perte ou de fuite. `database/data/` est dans le `.gitignore` parce qu'il contient des données personnelles : ne jamais le versionner ni le publier.

Les tables ont d'abord été créées avec l'interface de Supabase, puis exportées. Les scripts doivent donc être maintenus à la main : après chaque changement fait dans l'interface, mettre à jour le fichier correspondant.

Ordre d'exécution dans le SQL editor de Supabase :

1. `1_tables/` dans l'ordre numérique. La table `public.user_roles` (voir plus bas) doit exister avant l'étape 2.
2. `2_functions/` : `is_admin`, `is_staff`, `renumber_impro_after_delete`, `renumber_tournoi_after_delete`.
3. `3_policies/` : voir `policies.txt` pour la logique voulue par rôle afin de configurer le RLS dans Supabase.
4. `data/` : import des fichiers CSV, dans l'ordre des dépendances.

> **À compléter / vérifier** : l'état actuel des scripts ne permet pas encore une recréation fiable.
> - `3_policies/policies.txt` décrit les règles en texte : les `create policy` réelles ne sont pas dans le dépôt.

### Rôles

Les rôles sont dans la table `public.user_roles` :

| Colonne | Type | Description |
| --- | --- | --- |
| `user_id` | uuid | `id` de l'utilisateur dans `auth.users` |
| `role_string` | text | `'ADMIN'` ou `'STAFF'` |

Pour donner un rôle :

1. Créer l'utilisateur dans Authentication → Users.
2. Copier son `id` (UUID).
3. Insérer une ligne dans `user_roles` avec cet `id` et le rôle voulu.

Un compte sans ligne dans `user_roles` peut se connecter, mais n'a aucun droit particulier.

Les fonctions de BD `public.is_admin()` et `public.is_staff()` sont utilisées dans les politiques RLS. `is_staff()` inclut aussi les admins. Dans l'application, les contrôles d'interface (`isAdmin()`, `isStaff()`, `staffOnly()`) servent uniquement à l'affichage : **la protection réelle est la RLS.**

### Buckets de stockage

Créer deux buckets dans Storage :

| Bucket | Visibilité | Contenu |
| --- | --- | --- |
| `public_photos` | Public | Photos des écoles et des équipes (logos, images sans personnes identifiables) |
| `private_photos` | **Privé** | Toute photo de personnes, en particulier d'enfants |

Dans `private_photos`, l'application génère des URL signées valides 5 minutes. Les fichiers doivent avoir des noms aléatoires (par exemple un UUID), jamais le nom de la personne. Les politiques du bucket limitent la lecture aux comptes autorisés.

### Authentification et MFA

1. Dans Authentication, activer la double authentification TOTP.
2. Créer les comptes à la main (pas d'inscription publique).
3. À la première connexion, l'utilisateur est dirigé vers la page `mfa-enroll`, où il scanne le code QR avec une application d'authentification. Aux connexions suivantes, il passe par `mfa-verify`.

## Sécurité

L'application manipulera des photos d'enfants. Au Québec, la **Loi 25** et le **Code civil du Québec** s'appliquent.

Règles à respecter :

- **La RLS est la vraie protection.** Cacher un bouton dans le frontend ne protège rien.
- Seule la clé publishable est dans le frontend. La clé `service_role` ne doit jamais s'y trouver.
- Les photos de personnes vont uniquement dans `private_photos`, avec des noms de fichiers aléatoires et des URL signées de courte durée.
- Le MFA peut être pertinent en production. Pour que le MFA protège réellement les données, les politiques de `private_photos` doivent aussi exiger un niveau `aal2` (`(select auth.jwt() ->> 'aal') = 'aal2'`) : sans cela, un jeton obtenu avec seulement le mot de passe pourrait lire le bucket sans passer par l'interface.

Après chaque changement de politique, tester au minimum quatre cas : sans connexion, connecté sans rôle, connecté en tant que `STAFF`, et connecté en tant qu'`ADMIN`.

## Déploiement

Pas encore défini. Le build s'obtient avec `npm run build` : le dossier `dist/` contient des fichiers statiques à servir.