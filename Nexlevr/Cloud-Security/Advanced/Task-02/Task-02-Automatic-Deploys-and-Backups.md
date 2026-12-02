# Task 02 — Automatic Deploys and Backups

**Prepared by:** Hafsa Khan  
**Projects:** Booking Desk (deployment and database backup); THomIN (uptime monitoring)  
**NEXLEVR Cloud Security Internship — Advanced Quest 2**

## Objective

Document the automated deployment workflow, scheduled database backups and website availability monitoring used across the demonstration projects. Booking Desk is the deployment and database-backup target. THomIN is monitored separately.

## 1. Automatic deployment — Booking Desk

The repository contains the [Booking Desk GitHub Actions workflow](../../../../.github/workflows/deploy-booking-desk.yml).

- Trigger: push to `main` when files under `Nexlevr/Cloud-Security/Intermediate/Task-03/` or the workflow itself change.
- Manual trigger: `workflow_dispatch`.
- The workflow reads `SUPABASE_URL` and `SUPABASE_ANON_KEY` from repository secrets, generates deployment-time configuration and publishes the site to GitHub Pages.
- The workflow is configured. A successful run screenshot is still required in the evidence folder.

## 2. Scheduled database backups — Booking Desk

The [Supabase backup workflow](../../../../.github/workflows/supabase-backup.yml) is configured to run daily at 02:00 UTC and can also be started manually.

- Database export: PostgreSQL `pg_dump` custom format.
- Output: timestamped `.dump` file uploaded as a GitHub Actions artifact.
- Artifact retention: 30 days.
- Required secret: `SUPABASE_DB_URL`. The connection URI remains in GitHub Actions secrets and is not committed.

A manual workflow run completed successfully on 2 December 2026. GitHub Actions generated the artifact `supabase-database-backup-46943849327` (56.9 KB). This verifies that the workflow produced an artifact. A separate restore test is still required before claiming recoverability.

## 3. Uptime monitoring — THomIN

UptimeRobot monitors the THomIN demo site:

[https://hafsa-khan01.github.io/THomIN/](https://hafsa-khan01.github.io/THomIN/)

- Monitor type: HTTP(s).
- Check interval: every 5 minutes.
- Dashboard showed the monitor as Up.
- An UptimeRobot UP/resolved notification was received by email on 3 December 2026.

This monitor is for THomIN, not Booking Desk. The email evidence confirms delivery of the UP/resolved notification; it does not demonstrate a DOWN incident.

## 4. Restore and security considerations

- Keep database credentials and API keys in GitHub Actions secrets.
- Download backup artifacts to a secure location when longer retention is required.
- Test restoration in a separate PostgreSQL database before relying on a backup for recovery.
- Review the target database and obtain approval before using `pg_restore --clean`, because it replaces existing objects.
- Use test data only in this demonstration application.

## 5. Evidence

Screenshots are stored in [Task 02 Evidence](Evidence/README.md).

- Successful deployment run — still to be captured.
- Successful Supabase backup workflow run — captured.
- Backup artifact details — still to be captured as a separate screenshot.
- THomIN UptimeRobot monitor dashboard — captured.
- THomIN UP/resolved email notification — captured.
- UptimeRobot setup screens — included as supporting evidence.

The evidence README lists the exact filenames. Never include passwords, database connection strings, API keys or other secrets in screenshots.
