# Task 02 — Automatic Deploys and Backups

**Prepared by:** Hafsa Khan  
**Project:** Booking Desk  
**NEXLEVR Cloud Security Internship — Advanced Quest 2**

## Objective

Set up a GitHub-based deployment pipeline, scheduled database backups and uptime notifications for a live website. The existing Booking Desk application is used as the deployment target.

**Live site:** https://hafsa-khan01.github.io/CyberForge-Labs/

## 1. Automatic deployment

The repository already contains a GitHub Actions workflow at `.github/workflows/deploy-booking-desk.yml`.

- Trigger: push to `main` when files under `Nexlevr/Cloud-Security/Intermediate/Task-03/` or the workflow itself change.
- Manual trigger: `workflow_dispatch`.
- Build job: checks out the repository, reads the `SUPABASE_URL` and `SUPABASE_ANON_KEY` repository secrets, generates the deployment-time `config.js`, and packages the site.
- Deploy job: publishes the artifact to GitHub Pages.
- Permissions are limited to repository contents read, Pages write and OIDC token access.
- Concurrency prevents overlapping Pages deployments.

This workflow is already present in the repository. A fresh push and a successful Actions run should be captured as evidence for this task.

## 2. Scheduled database backups

A scheduled GitHub Actions workflow is provided at `.github/workflows/supabase-backup.yml`.

- Schedule: daily at 02:00 UTC.
- Manual trigger: `workflow_dispatch`.
- Database export: PostgreSQL `pg_dump` custom-format backup.
- Output: a timestamped `.dump` file uploaded as a GitHub Actions artifact.
- Retention: 30 days.
- Required repository secret: `SUPABASE_DB_URL`, containing the PostgreSQL connection URI for the Booking Desk Supabase database.

The workflow deliberately fails if the secret is missing or the backup file is empty. Do not put the connection URI, database password or service-role key in source code.

**Configuration still required:** add `SUPABASE_DB_URL` under GitHub repository Settings → Secrets and variables → Actions → New repository secret. Use the database connection URI from the Supabase project dashboard. Prefer the session pooler connection if the direct connection is not reachable from GitHub-hosted runners. Protect the password and keep the secret private.

**Validation:** run the workflow manually once from GitHub Actions. Confirm the run succeeds and an artifact containing a non-empty `.dump` file is available. Until this test passes, the scheduled backup is configured in code but is not yet verified as operational.

### Restore procedure

Download the required artifact from the workflow run, keep it in a secure location and restore it to a compatible PostgreSQL database using:

```bash
pg_restore --clean --if-exists --no-owner --no-privileges \
  --dbname="$RESTORE_DATABASE_URL" supabase-backup.dump
```

Review the target database and obtain approval before using `--clean`, because it replaces existing objects. Test restoration in a separate database first. Store `RESTORE_DATABASE_URL` securely and never commit it.

## 3. Uptime monitoring and alert

Use UptimeRobot to monitor the public Booking Desk URL:

`https://hafsa-khan01.github.io/CyberForge-Labs/`

Configuration:

1. Create or sign in to an UptimeRobot account.
2. Add a new **HTTP(s)** monitor.
3. Set the URL to the live site above.
4. Choose a suitable check interval available on the account.
5. Add an email alert contact and confirm the verification email.
6. Save the monitor and confirm its status is **Up**.
7. Capture the monitor status and alert-contact configuration as evidence. Do not expose private contact details in public screenshots.

The monitor must be created and verified in the UptimeRobot account; this repository cannot create an external account or verify an email contact on the user's behalf.

## 4. Security and reliability

- GitHub Actions secrets are used for credentials; secrets are not written into the repository.
- The backup workflow has read-only repository permission.
- Backup artifacts are retained for 30 days; download important recovery points to a separately controlled location if longer retention is required.
- A backup is not considered reliable until a restore test has succeeded.
- Uptime alerts detect availability failures; they do not replace application logs, database monitoring or incident response.
- The Booking Desk is a demonstration application. Use test data only.

## 5. Evidence checklist

Capture genuine screenshots of:

1. GitHub Actions deployment run showing a successful run.
2. A new commit/push triggering the deployment workflow.
3. GitHub Actions backup run showing success.
4. The generated backup artifact and its file size.
5. UptimeRobot monitor showing the site as Up.
6. UptimeRobot alert contact verified (hide personal information).

## 6. Current implementation record

| Component | Implementation | Verification |
|---|---|---|
| Automatic deployment | Existing GitHub Actions Pages workflow | Capture a fresh successful push-triggered run |
| Scheduled backup | Daily GitHub Actions workflow added | Add `SUPABASE_DB_URL` and run manually |
| Backup artifact | 30-day Actions artifact retention | Confirm artifact exists and is non-empty |
| Uptime alert | UptimeRobot HTTP(s) monitor procedure | Create monitor, verify contact and capture Up status |
| Restore | PostgreSQL `pg_restore` procedure documented | Perform a test restore in a separate database |

Do not mark the task cleared until the backup workflow has produced a valid artifact and the uptime monitor and alert contact have been verified.
