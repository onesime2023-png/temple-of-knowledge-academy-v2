# Temple of Knowledge Academy — migration notes

## Source snapshot
- Imported from `temple-of-knowledge-academy-main.zip` (2026-11-28 session).
- Original extracted snapshot preserved separately as `temple-of-knowledge-academy-backup`.
- The ZIP did not contain `.git`, environment files, Supabase migrations, or SQL schema.

## Route migration
- `/` moved to `src/app/(public)/page.tsx`.
- `/login` moved to `src/app/(auth)/login/page.tsx`.
- `/register` moved to `src/app/(auth)/register/page.tsx`.
- `/admin` and `/admin/students` moved to `src/app/(dashboard)/admin/...`.
- URL paths are expected to remain unchanged because route groups are URL-neutral.

## Learner components
- `StudentsList` moved to `src/modules/learners/components/students-list.tsx`.
- `StudentEditForm` moved to `src/modules/learners/components/student-edit-form.tsx`.

## Preserved
- Existing Supabase browser/server clients and proxy/session refresh.
- Existing server-side `requireAdmin` authorization check.
- Existing page logic and Supabase queries/RPC call.
- Existing styles, metadata, package manifests, and static assets.

## Not implemented by this migration
- New centres, dashboards, modules, database entities, SQL functions, or RLS policies.
- Forgot/reset password and other target routes not present in the source archive.


## Structural completion
- The missing directories from the target architecture have been materialized in the ZIP.
- Empty planned areas are represented by `.gitkeep`; they are not claimed as implemented features.
- See `README-STRUCTURE.md` and `docs/architecture/target-tree.md`.
