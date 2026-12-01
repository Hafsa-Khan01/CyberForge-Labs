# Task 03 — Deploy a Full-Stack App

**Prepared by:** Hafsa Khan  
**Project:** Booking Desk  
**Completed:** 1 December 2026  
**Stack:** HTML, CSS, JavaScript, Supabase PostgreSQL and GitHub Pages

## 1. Project overview

Booking Desk is a booking-request demonstration application. Visitors can submit their name, email address, requested date, guest count and optional notes. The frontend validates the form and sends the booking request to a Supabase PostgreSQL table.

The frontend is a static site hosted on GitHub Pages. Supabase provides the hosted database and Data API. GitHub Actions prepares the public configuration and publishes the site.

**Live application:** https://hafsa-khan01.github.io/CyberForge-Labs/

## 2. Architecture

`Browser form → Supabase client → Supabase Data API → PostgreSQL bookings table`

GitHub Actions deploys the static frontend from the Task-03 directory to GitHub Pages. This is a static frontend connected to a managed backend service; it does not use a separately hosted custom application server.

## 3. Project files

- `index.html` — booking form structure
- `styles.css` — responsive interface and form styling
- `app.js` — form validation and Supabase insert request
- `config.js` — deployment-time public Supabase configuration
- `.env.example` — environment-variable reference with placeholders only
- `supabase/schema.sql` — database table, grants and row-level security policy

## 4. Database setup

1. Created the Booking-Desk project on Supabase Free.
2. Ran `supabase/schema.sql` in the Supabase SQL Editor.
3. Created the `public.bookings` table with Row Level Security enabled.
4. Configured the public role to insert booking requests without public read, update or delete access.
5. Used the project's URL and publishable/anon key for the frontend configuration.

The browser uses only the publishable/anon key. The Supabase service-role key is not included in frontend code or repository files.

## 5. GitHub Actions secrets

Added these repository Actions secrets:

| Secret | Purpose |
|---|---|
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_ANON_KEY` | Supabase publishable/anon key |

The deployment workflow checks for both secrets and generates `config.js` during deployment. The actual key values are not stored in the report.

## 6. Deployment

1. Set GitHub Pages deployment source to **GitHub Actions**.
2. Added the two repository secrets.
3. Ran the **Deploy Booking Desk** workflow.
4. The latest workflow run completed successfully.
5. Opened the live Pages site and confirmed that the booking form rendered.

**Deployment workflow:** [deploy-booking-desk.yml](https://github.com/Hafsa-Khan01/CyberForge-Labs/blob/main/.github/workflows/deploy-booking-desk.yml)

## 7. Functional test

Submitted a demonstration booking using test-only details. The live application displayed:

> Your booking request has been received.

The Supabase project dashboard reported a healthy project and healthy Database, PostgREST and API Gateway services. The SQL schema had been applied successfully and the `public.bookings` table was created.

The success message confirms that the form submission completed through the application flow. A separate visual check of the inserted test row in Supabase Table Editor is still recommended as a final database audit.

## 8. Security considerations

- Keep the Supabase service-role key private.
- Use Row Level Security and least-privilege database grants.
- Validate form inputs and enforce constraints in PostgreSQL.
- Use synthetic test details only for this demonstration.
- Before production use, add abuse protection such as CAPTCHA or rate limiting, server-side validation, and a privacy and data-retention policy.
- Review free-tier usage limits before relying on this setup for a production service.

## 9. Rollback plan

### Frontend rollback

1. Open the repository commit history.
2. Identify the last known-good commit.
3. Revert the faulty commit using GitHub's **Revert** action, or run `git revert <bad-commit-sha>` in a local clone.
4. Push the revert commit to `main`.
5. GitHub Actions publishes the reverted frontend.
6. Confirm the previous version loads and submit a test booking.

A revert creates a new commit and preserves shared history.

### Database rollback

A frontend rollback does not remove booking records. Do not drop the bookings table as part of a frontend rollback. For schema changes, take an appropriate backup first and use a reviewed migration with a matching rollback plan. Confirm that no required data will be lost before reversing a database migration.

## 10. Deployment record

| Check | Result |
|---|---|
| Supabase project | Created; status Healthy |
| Database schema | Applied successfully |
| `public.bookings` table | Created; RLS enabled |
| GitHub Actions secrets | Added |
| GitHub Actions deployment | Successful |
| GitHub Pages frontend | Live |
| Booking form | Test submission displayed the success message |
| Table Editor row audit | Recommended final manual check |

