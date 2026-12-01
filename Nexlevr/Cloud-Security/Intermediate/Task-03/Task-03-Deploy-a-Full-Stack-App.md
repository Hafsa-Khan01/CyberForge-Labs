# Task 03 — Deploy a Full-Stack App

**Prepared by:** Hafsa Khan  
**Project:** Booking Desk  
**Stack:** HTML, CSS, JavaScript, Supabase PostgreSQL and GitHub Pages

## 1. Project overview

Booking Desk is a small booking-request application. Visitors submit their name, email address, requested date, guest count and optional notes. The browser sends the validated form data to a Supabase PostgreSQL table.

The frontend is a static site. Supabase provides the hosted database and API. GitHub Pages serves the application, while GitHub Actions prepares the public configuration and publishes the site.

## 2. Architecture

`Browser form → Supabase client → Supabase API → PostgreSQL bookings table`

GitHub Actions deploys the static frontend from the `Task-03` directory to GitHub Pages.

## 3. Project files

- `index.html` — booking form structure
- `styles.css` — responsive interface and accessible form styling
- `app.js` — form validation and Supabase insert request
- `config.js` — deployment-time public Supabase configuration
- `.env.example` — environment-variable reference with placeholders only
- `supabase/schema.sql` — database table and row-level security policy

## 4. Database setup

1. Create a Supabase project on the Free plan.
2. Open the SQL Editor in the Supabase dashboard.
3. Run `supabase/schema.sql`.
4. Confirm that the `public.bookings` table exists.
5. In Project Settings → API, copy the project URL and publishable/anon key.

The table stores a generated ID, full name, email, event date, guest count, optional notes and creation timestamp.

Row Level Security is enabled. The public role can insert valid booking requests but has no policy to read, update or delete booking records. Never use the Supabase `service_role` secret in browser code.

## 5. Environment variables and deployment configuration

Create two GitHub repository secrets:

| Secret | Value |
|---|---|
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_ANON_KEY` | Supabase publishable/anon key |

In GitHub, open Settings → Secrets and variables → Actions → New repository secret. Add both values there.

The publishable/anon key is designed for browser use when Row Level Security is correctly configured. The service-role key is privileged and must never be exposed to the frontend or committed to Git.

For local setup, use `.env.example` as a reference and supply the same values through a local, untracked configuration file. The deployed static frontend receives the two values through GitHub Actions and writes them into `config.js` during the build.

## 6. GitHub Pages deployment

1. Open the repository Settings → Pages.
2. Set the build and deployment source to **GitHub Actions**.
3. Add the two repository Actions secrets described above.
4. Run the **Deploy Booking Desk** workflow from the Actions tab, or push a change to the Task-03 application files.
5. Wait for the workflow to finish successfully.
6. Open the Pages URL shown in the deployment workflow and submit a test booking.

Do not submit real personal information while using this demonstration application.

## 7. Verification

After deployment:

- Confirm the booking page loads over HTTPS.
- Submit a test booking with a future date.
- Confirm the success message appears.
- In Supabase Table Editor, confirm the test row was inserted.
- Verify that an unauthenticated public request cannot read the bookings table.

Record the actual live URL and test result after the deployment is complete. Do not treat a successful GitHub Actions build alone as proof that the database integration works.

## 8. Rollback plan

### Frontend rollback

1. Open the repository commit history.
2. Identify the last known-good commit before the faulty change.
3. Revert the faulty commit using GitHub's **Revert** action, or run `git revert <bad-commit-sha>` in a local clone.
4. Push the revert commit to `main`.
5. GitHub Actions publishes the reverted frontend.
6. Confirm the previous version loads and submit a test booking.

A revert creates a new commit; it does not rewrite shared history.

### Database rollback

Frontend rollback does not delete booking records. Avoid dropping the bookings table as part of an application rollback. For a database schema change, take an appropriate backup first and apply a reviewed, backward-compatible migration. If a migration must be reversed, use its matching rollback SQL only after confirming that no required data will be lost.

## 9. Security and operational notes

- Keep the Supabase service-role key private.
- Use Row Level Security and least-privilege database grants.
- Validate input in the browser and enforce constraints in PostgreSQL.
- The public form is a learning demonstration; before production use, add abuse protection such as CAPTCHA/rate limiting, server-side validation and a privacy/retention policy.
- Review Supabase usage limits and GitHub Pages limits before relying on free-tier hosting for a production service.

## 10. Deployment record

Complete this section after the live deployment has been verified.

| Item | Result |
|---|---|
| Frontend URL | Pending deployment |
| Database project | Pending setup |
| Test booking | Pending live verification |
| GitHub Actions deployment | Pending first run |
