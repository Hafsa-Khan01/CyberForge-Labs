# Task 02 — Automatic Deploys and Backups

**Prepared by:** Hafsa Khan  
**Projects:** Booking Desk (deployment and database backup); THomIN (uptime monitoring)  
**NEXLEVR Cloud Security Internship — Advanced Quest 2**

## Objective

Configure and document automated deployment, scheduled database backups and website availability monitoring across the demonstration projects. Booking Desk handles deployment and database backups, while THomIN has a separate uptime monitor.

## 1. Automatic deployment — Booking Desk

The repository contains the [Booking Desk GitHub Actions workflow](../../../../.github/workflows/deploy-booking-desk.yml).

- Trigger: push to `main` when files under `Nexlevr/Cloud-Security/Intermediate/Task-03/` or the workflow itself change.
- Manual trigger: `workflow_dispatch`.
- The workflow reads `SUPABASE_URL` and `SUPABASE_ANON_KEY` from repository secrets, generates deployment-time configuration and publishes the site to GitHub Pages.

## 2. Scheduled database backups — Booking Desk

The [Supabase backup workflow](../../../../.github/workflows/supabase-backup.yml) is configured to run daily at 02:00 UTC and can also be started manually.

- Database export: PostgreSQL `pg_dump` custom format.
- Output: timestamped `.dump` file uploaded as a GitHub Actions artifact.
- Artifact retention: 30 days.
- Required secret: `SUPABASE_DB_URL`, stored in GitHub Actions secrets.

A manual workflow run completed successfully on 2 December 2026. GitHub Actions generated the artifact `supabase-database-backup-46943849327` (56.9 KB).

## 3. Uptime monitoring — THomIN

UptimeRobot monitors the THomIN demo site:

[THomIN live site](https://hafsa-khan01.github.io/THomIN/)

- Monitor type: HTTP(s).
- Check interval: every 5 minutes.
- Monitor status: Up.
- An UptimeRobot UP/resolved notification was received by email on 3 December 2026.

This monitoring setup is dedicated to THomIN and is separate from Booking Desk.

## 4. Security and backup practices

- Store database credentials and API keys in GitHub Actions secrets.
- Keep connection strings and service credentials out of repository files.
- Download backup artifacts to a secure location when longer retention is needed.
- Use a separate PostgreSQL environment for recovery exercises.
- Review the target database before using `pg_restore --clean`, because it replaces existing objects.
- Use test data only in this demonstration application.

## 5. Evidence

The six screenshots are organized in the [Task 02 Evidence folder](Evidence/). They cover the successful Supabase backup workflow, THomIN uptime status, email notification and UptimeRobot setup.

The deployment and backup workflows are available directly in the repository:

- [Deploy Booking Desk](../../../../.github/workflows/deploy-booking-desk.yml)
- [Supabase database backup](../../../../.github/workflows/supabase-backup.yml)

Never include passwords, database connection strings, API keys or other secrets in screenshots.
