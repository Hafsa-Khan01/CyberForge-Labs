# Advanced

## Quest 1 — Hosting Plan for a Startup

Prepared a cloud hosting and infrastructure plan for **THomIN**, a fictional real-estate startup and property-discovery website.

The plan covers the proposed application architecture, hosting options, monthly cost estimate, security controls, backups and scaling considerations.

**Hosting plan:** [THomIN — Hosting & Infrastructure Plan](Task-01/Hosting-Plan.md)  
**Cost estimate:** [Monthly Hosting Cost Comparison](Task-01/Monthly-Costs.csv)

The recommended managed-cloud setup is estimated at approximately **USD 45.93/month**, excluding optional compute, taxes and usage overages. This is a planning estimate, not a live quote.

## Quest 2 — Automatic Deploys and Backups

Quest 2 brings together three cloud operations components while keeping their project roles distinct:

- **Booking Desk:** GitHub Actions deployment to GitHub Pages.
- **Booking Desk:** scheduled Supabase PostgreSQL backups, including a successful workflow run and generated backup artifact.
- **THomIN:** UptimeRobot HTTP(s) monitoring with a five-minute check interval and email notification.

**Task 02 report:** [Automatic Deploys and Backups](Task-02/Task-02-Automatic-Deploys-and-Backups.md)  
**Evidence:** [Task 02 Evidence Folder](Task-02/Evidence/)
