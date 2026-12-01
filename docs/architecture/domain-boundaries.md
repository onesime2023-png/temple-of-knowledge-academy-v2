# Domain boundaries — Temple of Knowledge Academy

## Centres

The seven centre names and URL-safe slugs are defined in
`src/modules/centres/configuration/centres.ts`. This is an application-level
catalogue only; it does not assert that corresponding Supabase rows or tables
exist.

## Requests and confirmed enrolments

A training request/application is an expression of interest and must remain a
separate workflow from a confirmed enrolment. A service request/quotation is a
separate workflow again and must not be treated as a training application or
an enrolment. Any persistence implementation must first be reconciled with the
actual Supabase schema and RLS policies; no table, column, RPC or policy is
assumed by this architecture note.

## Dashboard areas

The target route groups reserve distinct areas for learner, teacher, parent,
pedagogy, finance and administration. A route folder is not evidence that the
corresponding workflow is implemented. Each area must be marked operational
only after its data access, permissions and user flows are implemented and
verified.
