# Politiques d'accès (RLS)

Résumé des règles voulues par rôle. Les `create policy` réelles se trouvent dans Supabase : ce document décrit l'intention et doit être mis à jour avec elles.

## Photos

Les photos sont dans deux buckets: `private_photos` et `public_photos`.

Visualiser des photos de `private_photos` est restreint seulement aux utilisateurs connectés dont le rôle est `ADMIN`, avec la politique suivante:

```sql
(
  bucket_id = 'private_photos' AND 
  EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE (
        user_roles.user_id = (select auth.uid()) AND 
        user_roles.role_string = 'ADMIN'
    )
  )
)
```

| Bucket | Ressources disponibles | Remarque |
| --- | --- | --- |
| `public_photos` | Écoles, équipes, staff  | |
| `private_photos` | Coachs, interprètes | Pas de photos d'interprètes encore. |

## Base de données

### Légende

| Code | Signification |
| :---: | --- |
| **X** | Personne ne peut y accéder, changements faits dans l'interface Supabase |
| **admin** | `authenticated` et `'ADMIN'` dans `user_roles` |
| **staff** | `authenticated` et `'STAFF'` ou `'ADMIN'` dans `user_roles` |
| **auth** | `authenticated`: connecté à un compte des Users de Supabase |
| **anon** | Tout le monde peut y accéder même sans connexion |

Les permissions sont cumulatives : un rôle a aussi accès à tout ce qui est listé sous lui.

| Table | Create | Read | Update | Delete |
| --- | :---: | :---: | :---: | :---: |
| coach | X | auth | X | X |
| ecole | X | anon | X | X |
| equipe | X | anon | X | X |
| equipe_coach | X | auth | X | X |
| impro | staff | anon | staff | staff |
| interprete | X | staff | X | X |
| match | admin | anon | staff | X |
| penalite | staff | anon | X | X |
| presence | staff | staff | X | staff |
| remplacement | staff | staff | X | staff |
| saison | X | anon | X | X |
| staff | X | auth | X | X |
| staff_saison | X | auth | X | X |
| tournoi | X | anon | X | X |
| user_roles | X | auth | X | X |

`user_roles` a la particularité d'avoir un READ seulement pour son propre utilisateur.