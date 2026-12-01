# Rapport de migration — Temple of Knowledge Academy

Date : 28 novembre 2026
Source : `temple-of-knowledge-academy-main.zip` fourni dans la conversation.

## 1. Sauvegarde et limites de traçabilité

- Une copie complète du projet extrait a été conservée séparément sous `/mnt/data/temple-of-knowledge-academy-backup`.
- L'archive source ne contient pas de répertoire `.git` : aucune branche Git ni Pull Request ne peut être créée à partir de cette archive seule.
- Aucun fichier `.env`, schéma SQL, migration Supabase, configuration Supabase ou jeu de tests n'était présent dans l'archive.

## 2. Avant / après

| Zone | Avant | Après |
|---|---|---|
| Accueil | `src/app/page.tsx` | `src/app/(public)/page.tsx` |
| Connexion | `src/app/login/page.tsx` | `src/app/(auth)/login/page.tsx` |
| Inscription | `src/app/register/page.tsx` | `src/app/(auth)/register/page.tsx` |
| Administration | `src/app/admin/...` | `src/app/(dashboard)/admin/...` |
| Liste apprenants | Composant local à la route admin | `src/modules/learners/components/students-list.tsx` |
| Formulaire apprenant | Composant local à la route admin | `src/modules/learners/components/student-edit-form.tsx` |
| Services Supabase | `src/lib/supabase/...` | Inchangés |
| Contrôle administrateur | `src/lib/auth/require-admin.ts` | Inchangé |

Les groupes `(public)`, `(auth)` et `(dashboard)` sont des groupes de routes Next.js et ne sont pas ajoutés aux URL. Les routes existantes conservent donc leurs chemins attendus : `/`, `/login`, `/register`, `/admin`, `/admin/students` et `/admin/students/[id]`.

## 3. Fichiers déplacés

1. `src/app/page.tsx` → `src/app/(public)/page.tsx`
2. `src/app/login/page.tsx` → `src/app/(auth)/login/page.tsx`
3. `src/app/register/page.tsx` → `src/app/(auth)/register/page.tsx`
4. `src/app/admin/page.tsx` → `src/app/(dashboard)/admin/page.tsx`
5. `src/app/admin/students/page.tsx` → `src/app/(dashboard)/admin/students/page.tsx`
6. `src/app/admin/students/[id]/page.tsx` → `src/app/(dashboard)/admin/students/[id]/page.tsx`
7. `src/app/admin/students/students-list.tsx` → `src/modules/learners/components/students-list.tsx`
8. `src/app/admin/students/[id]/student-edit-form.tsx` → `src/modules/learners/components/student-edit-form.tsx`

## 4. Fichiers modifiés ou ajoutés

- Modifié : `src/app/(dashboard)/admin/students/page.tsx` — import du composant `StudentsList` actualisé.
- Modifié : `src/app/(dashboard)/admin/students/[id]/page.tsx` — import du composant `StudentEditForm` actualisé.
- Ajouté : `MIGRATION-NOTES.md` — inventaire des décisions et limites.
- Ajouté : `MIGRATION-REPORT.md` — présent rapport.

Aucun code métier ni appel Supabase n'a été supprimé ou remplacé pendant cette migration.

## 5. Fonctionnalités conservées

- Page d'accueil publique.
- Connexion par e-mail/mot de passe via Supabase Auth.
- Inscription via Supabase Auth.
- Tableau de bord administrateur.
- Liste des profils ayant le rôle `learner`.
- Consultation du profil d'un apprenant.
- Modification du profil via l'appel RPC existant `admin_update_student`.
- Contrôle serveur de la session et du rôle `admin` dans `requireAdmin`.
- Actualisation de session/cookies Supabase via `src/proxy.ts` et `src/lib/supabase/proxy.ts`.

## 6. Fonctionnalités restant à développer ou à vérifier

- Les six autres espaces du tableau de bord cible : enseignant, parent, pédagogie, finance et leurs modules associés (en plus des espaces apprenant et admin déjà amorcés).
- Gestion des sept centres et de leurs contenus.
- Gestion des enseignants, parents, classes, groupes, emplois du temps, cours, présences, évaluations, résultats, ressources et certificats.
- Gestion des demandes de formation et des demandes de prestation, distincte des inscriptions définitives.
- Routes de récupération/réinitialisation du mot de passe, vérification d'e-mail et accès non autorisé : elles sont prévues dans la cible mais absentes du code source.
- La page de connexion contient un lien vers `/forgot-password`, route absente à ce stade.
- Vérifier dans le projet Supabase réel l'existence et la signature de `admin_update_student`, les colonnes de `profiles`, les politiques RLS et les éventuels triggers. Aucune définition n'a été fournie ; aucune n'a été inventée.
- Les destinations sociales et coordonnées de démonstration de la page d'accueil doivent être confirmées avant publication.

## 7. Contrôles réalisés

| Contrôle | Résultat |
|---|---|
| Inventaire des routes | 6 fichiers de page détectés après migration |
| Détection de routes dupliquées parmi les pages déplacées | Aucune collision détectée dans l'arborescence migrée |
| Vérification statique des imports locaux (`@/` et relatifs) | Aucun chemin local manquant détecté par le vérificateur de chemins |
| ESLint | Non exécuté : dépendances npm indisponibles dans l'environnement de travail |
| TypeScript (`tsc --noEmit`) | Non exécuté : compilateur TypeScript indisponible |
| Build Next.js | Non exécuté : dépendances Next.js indisponibles |
| Authentification réelle Supabase | Non vérifiable sans variables d'environnement et projet Supabase accessible |
| Permissions/RLS réelles | Non vérifiables sans schéma et politiques SQL du projet Supabase |

Une tentative de `npm ci --no-audit --no-fund` a expiré sans installer les exécutables `next`, `eslint` et `tsc`. Les contrôles non exécutés ne sont donc pas déclarés réussis.

## 8. Conclusion

La migration structurelle des fichiers existants vers les groupes de routes cible et le module apprenants est effectuée. Les URL existantes sont conservées par l'utilisation des groupes de routes Next.js. Les vérifications statiques de chemins d'import ne signalent aucun import local manquant.

Cette livraison est une première migration architecturale, pas une validation de production : ESLint, TypeScript, build, authentification connectée et RLS restent à exécuter dès que les dépendances et la configuration Supabase du projet seront disponibles.

## 9. Poursuite de la migration — fondations des centres et domaines

- Création des répertoires de ressources publiques prévus (`public/images/...`, `icons`, `logos`, `documents`, `fonts`, `videos`). Les répertoires de centres reprennent les sept intitulés fournis.
- Création des répertoires de composants partagés (`src/components/ui`, `layout`, `forms`, `tables`, `charts`, `navigation`, `media`, `feedback`) et des répertoires de modules correspondant au découpage cible. Les répertoires sans code métier contiennent uniquement un `.gitkeep` pour préserver leur présence dans l'archive ; ils ne sont pas présentés comme des fonctionnalités.
- Ajout de `src/modules/centres/types/centre.ts` et `src/modules/centres/configuration/centres.ts` : catalogue typé des sept centres, limité aux noms, slugs et emplacements d'images demandés. Aucune donnée ni table Supabase n'est supposée.
- Ajout de `docs/architecture/domain-boundaries.md` pour formaliser la séparation entre demandes de formation, demandes de prestation/devis et inscriptions définitives.
- Vérification statique relancée : 0 import local manquant détecté et 0 collision entre les routes `page.tsx` présentes.

## 10. Contrôles complémentaires et limites

- `tsc --noEmit` a été tenté avec le compilateur global, mais échoue avant l'analyse du code : plusieurs définitions de types (`estree`, `json-schema`, `json5`, `node`, `react`, `react-dom`) sont absentes de `node_modules`.
- `npm ci --ignore-scripts --no-audit --no-fund` a dépassé le délai d'exécution disponible ; l'installation n'a pas abouti. Le répertoire `node_modules` incomplet a été retiré de la livraison pour éviter d'inclure des dépendances corrompues/incomplètes. Il faudra exécuter `npm ci` dans un environnement avec accès au registre npm.
- ESLint et le build Next.js n'ont pas pu être exécutés : les dépendances du projet ne sont pas installées.
- Aucun test d'authentification réel, test de permissions ou test RLS n'a été exécuté, faute de configuration et de projet Supabase de test.
- Complément de structure : création des répertoires de routes prévus pour les zones publiques, authentification, les six espaces de tableau de bord, les API, Supabase, tests, documentation, scripts, styles, types et configuration. Les emplacements non implémentés sont matérialisés par `.gitkeep` uniquement : aucune page ou API factice n'a été ajoutée.


## 11. Complément demandé — matérialisation complète de l'arborescence cible

À la demande du propriétaire du projet, les répertoires manquants de l'arborescence 2 ont été ajoutés à cette archive, notamment :
- les routes publiques détaillées (présentation, actualités, formations, demandes, services, centres, pages légales et FAQ) ;
- les routes d'authentification prévues ;
- les espaces learner, teacher, parent, pedagogy, finance et les sections complémentaires admin ;
- les répertoires API, composants partagés, modules métier, hooks, types, configuration, styles et animations ;
- les ressources statiques, documentation, tests, scripts et dossiers Supabase ;
- `.env.example`, `supabase/config.toml`, `src/styles/main.scss` et les documents de structure.

Les répertoires sans implémentation contiennent des `.gitkeep` ou des fichiers README. Aucun écran, endpoint, schéma SQL, fonction métier ou politique RLS factice n'a été créé pour donner l'impression qu'une fonctionnalité existe. Les fichiers applicatifs préexistants ont été conservés.

La présence structurelle est vérifiée dans l'archive livrée. Elle ne constitue pas une validation de compilation, de build, de fonctionnement Supabase ou de sécurité. La configuration SCSS est un point d'extension : les styles actuellement utilisés restent dans `src/app/globals.css`.
