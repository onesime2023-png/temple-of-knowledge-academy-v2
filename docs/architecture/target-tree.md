# Arborescence cible — Temple of Knowledge Academy

Cette archive matérialise les répertoires de l'arborescence 2. Les dossiers non encore développés contiennent un `.gitkeep` ou un README : leur présence ne signifie pas que les fonctionnalités correspondantes sont déjà codées.

## Principes
- `src/app`: routes publiques, authentification, tableaux de bord et API Next.js.
- `src/components`: composants transversaux réutilisables.
- `src/modules`: domaines métier séparés par responsabilité.
- `src/lib`, `src/hooks`, `src/types`, `src/config`: fondations partagées.
- `src/styles` et `src/animations`: présentation et animations.
- `public`: ressources statiques.
- `supabase`: migrations, fonctions, données initiales et tests.
- `tests`, `docs`, `scripts`: qualité, documentation et maintenance.

## Centres de l'Academy
1. Formation linguistique
2. Sciences informatiques
3. Soutien scolaire et coaching
4. Formation continue
5. Services informatiques
6. Arts, musique et culture
7. Études bibliques et théologiques

Les modules non encore implémentés restent volontairement sans logique métier factice. Les routes existantes et le code Supabase déjà présent ont été conservés.
