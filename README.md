# Earn Money Scholarship — India scholarship discovery platform

Responsive Next.js application for discovering scholarships across India. It includes public preview listings, authenticated access to the complete published directory, source references, student accounts, saved-scholarship dashboard, a guided scholarship finder, and a single-admin management interface.

## Stack
- Next.js 15 App Router + React + TypeScript
- Tailwind CSS + Lucide icons
- Supabase Auth + PostgreSQL + Row Level Security
- Vercel deployment
- Optional PostHog analytics (planned integration; app does not depend on it)

## Requirements
- Node.js 20.9+
- npm
- A Supabase project

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from Supabase Project Settings → API.
4. In Supabase SQL Editor, run `supabase/migrations/001_initial_schema.sql`.
5. If you already ran an earlier version of this migration, run the updated SQL again so the `provider_type` column and restricted `scholarship_previews` view are installed.
6. In Supabase Authentication settings, enable Email provider. Configure the local site URL and email redirect URLs (for local development: `http://localhost:3000`).
7. `npm run dev` and open `http://localhost:3000`.

## Create the single administrator
1. Sign up using the intended administrator email through `/login`.
2. In Supabase SQL Editor, promote that exact account (replace the email):

```sql
update public.profiles
set role = 'admin'
where email = 'admin@example.com';
```

3. Keep the admin account credentials private. Do not expose the Supabase service-role key in the frontend. The app uses only the anon/publishable key; RLS enforces permissions.

The application supports one administrator operationally. The database role is manually assigned; do not provide a public admin-signup route.

## Access rules
- Homepage is public.
- Anonymous visitors can read only the limited `scholarship_previews` database view (title, provider, short summary, scholarship type, provider type, amount, deadline, education level, verification status and creation date) for published records marked `is_public_preview = true`.
- Anonymous users have no SELECT permission on the full `scholarships` table. Full details are shown only after login.
- Authenticated users can read all published records.
- Only an admin can insert, update, or delete scholarship records.
- Users can only read/write their own saved-scholarship rows.
- The public-preview database constraint prevents an unpublished record from being exposed as a preview.

## Scholarship quality and verification
Every scholarship record requires a separate `source_url`. Keep `application_url` separate because the information source and application portal may differ. Use `verification_status` as follows:
- `unverified`: not checked; do not treat as validated.
- `source_checked`: source page reviewed, details may still need confirmation.
- `verified`: key details checked against the official provider source; set `last_verified_at`.

A source URL is not proof by itself. The administrator must check eligibility, amount, dates, provider and application route against the official source. Recheck time-sensitive listings before deadlines. Displayed information is informational, not a guarantee of eligibility or award.

## Admin workflow
Open `/admin` after logging in as the promoted admin. Add scholarships, supply official source URLs, select a verification state, then publish. Select `Public preview` only for the small subset intentionally visible without login. Edit or delete existing records from the same page.

## Included filters
Scholarship title/provider search, government/private provider type, eligible state, education level, eligible social category and college category. The guided homepage finder carries the selected criteria into the directory. Admins can maintain provider type, eligibility categories, college categories, income limits, minimum academic percentage, required documents and application instructions.

## Future integrations (not enabled in this starter)
- PostHog product analytics and privacy-conscious event tracking.
- Scholarship source monitoring / scheduled re-verification workflow.
- CSV import/export and bulk admin review.
- Email notifications for deadline reminders.
- Student profile-based eligibility matching and personalised recommendations.
- Advanced filters for course, income and academic marks (fields are stored in the schema; interactive filtering remains future work).
- International scholarship dataset with country, currency, degree level, institution and visa/ residency requirements.
- Multilingual UI and accessibility enhancements.

## Phase completion record
See `docs/ROADMAP.md` and the local Git history. Phase 8 is intentionally left for the project owner.

## Important implementation note
The visual design follows the supplied Earn Money Scholarship references: blue-and-white palette, illustrated hero, guided government/private scholarship finder, mobile-friendly form fields and responsive results/dashboard layouts. This is a working application scaffold, not a populated scholarship database. No scholarship facts have been fabricated. You must add and verify real scholarship records before public launch. Configure Supabase, apply the SQL migration, promote the admin account and test RLS with both anonymous and student accounts before deployment.
