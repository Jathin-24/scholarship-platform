# Development phases

## Phase 1 — Foundation
- Next.js, TypeScript, Tailwind, responsive design system.
- Environment template, reusable Supabase client and shared types.

## Phase 2 — Database and security
- PostgreSQL schema for profiles, scholarships and saved scholarships.
- Supabase Auth profile trigger, admin role helper and RLS policies.
- Public-preview versus authenticated listing access enforced in the database.

## Phase 3 — Public discovery
- Responsive, mobile-first landing page styled to the supplied Earn Money Scholarship reference images.
- Illustrated hero and guided Government / Private scholarship finder.
- Publicly selected scholarship previews.
- Scholarship directory with search, provider type, state, education-level, social-category and college-category filters.

## Phase 4 — Authentication and student area
- Email/password sign-up and login.
- Session-aware navigation and student dashboard.
- Saved-scholarship table and row-level ownership policy.
- Student dashboard lists saved scholarships and account role.

## Phase 5 — Scholarship details and provenance
- Scholarship detail page with eligibility, award, dates and application instructions.
- Separate official information source and application URL.
- Verification status and last-verified date display.

## Phase 6 — Single-admin operations
- Admin-only dashboard and CRUD workflow.
- Admin can maintain provider type, eligibility categories, college categories, income limit, minimum marks, documents and application instructions.
- Publish/unpublish and public-preview selection.
- Admin permission enforced by database RLS, not only UI checks.

## Phase 7 — Quality, documentation and handoff
- Responsive styling and empty/loading/error states.
- Setup guide, environment template, database migration and verification workflow.
- Local Git commits for phases 1–7.

## Phase 8 — Owner-led launch (intentionally not implemented)
- Connect production Supabase project and set production secrets.
- Add real scholarship data and verify each record against official sources.
- Set the real administrator email/role.
- Configure domain, production deployment, email settings and legal/privacy pages.
- Perform final security, accessibility, mobile and RLS tests.
