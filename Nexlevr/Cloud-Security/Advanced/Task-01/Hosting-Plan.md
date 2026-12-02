# Startup Hosting & Infrastructure Plan

**Prepared by:** Hafsa Khan  
**NEXLEVR Cloud Security Internship — Advanced Quest 1**  
**Project type:** Fictional startup infrastructure plan

## 1. Startup overview

**TeamBoard** is a fictional task-management web service for small teams. It allows users to organise projects, assign tasks, set due dates and track progress from a shared workspace.

This document is an infrastructure plan only. It does not claim that a production service has been built.

**Initial sizing assumptions:** approximately 500 registered users, up to 100 monthly active users, a small team and modest file storage. These are planning assumptions, not measured traffic.

## 2. Core requirements

- Public website and responsive team dashboard.
- User authentication and role-based workspace access.
- Relational database for users, workspaces, tasks and activity records.
- Object storage for optional task attachments.
- Transactional email for account verification and notifications.
- Automated deployment, backups, monitoring and logging.
- Secure handling of credentials and user data.

## 3. Hosting options

| Option | Typical setup | Advantages | Trade-offs |
|---|---|---|---|
| A — Managed cloud (recommended) | Vercel + Supabase + Cloudflare R2 | Fast setup, managed database/auth and simple deployments. | Multiple vendors; usage limits and billing need monitoring. |
| B — Single VPS | VPS running web app, API and PostgreSQL | More control and potentially lower base compute cost. | Team owns patching, database maintenance, backups and scaling. |
| C — Major cloud provider | Managed app, database, storage and monitoring | Broad services and mature scaling options. | More configuration and billing complexity for a small startup. |

## 4. Recommended architecture

| Component | Recommended service | Purpose |
|---|---|---|
| Frontend / web app | Vercel Pro | Production hosting, HTTPS and Git-based deployments. |
| Application/API | Server-side application/API layer | Protected operations; privileged actions remain server-side. |
| Authentication and database | Supabase Pro | Managed PostgreSQL and authentication; apply row-level security (RLS). |
| File storage | Cloudflare R2 | Optional task attachments in private storage. |
| Transactional email | Resend Free initially | Verification and task notifications. |
| Domain and DNS | Cloudflare Registrar and DNS | Domain and DNS management; enable MFA and registrar lock. |
| Source control and CI/CD | GitHub + GitHub Actions | Tests and deployment from approved branch updates. |
| Uptime monitoring | UptimeRobot Free | HTTP checks and email alerts. |

**Request flow:** User browser → hosted web app → protected application/API operations → Supabase authentication and PostgreSQL. Optional attachments are stored in private object storage. GitHub Actions deploys approved changes, while uptime monitoring checks the public application.

## 5. Monthly cost estimate

The accompanying CSV contains the itemised estimate. The recommended managed setup is approximately **USD 45.93/month**, before taxes and usage overages.

Assumptions:

- Vercel Pro: USD 20/month for one deploying seat.
- Supabase Pro: USD 25/month for the first project.
- Cloudflare R2: USD 0 while within the included free allowance.
- Resend Free and UptimeRobot Free: USD 0 within their starter allowances.
- GitHub Actions: USD 0 assumption for a public repository using standard runners.
- .com domain: USD 11.17/year, approximately USD 0.93/month.

A prototype may start on eligible free tiers, but free tiers are not a production guarantee. Review current limits and policies before launch.

## 6. Security risks and mitigations

| Risk | Potential impact | Mitigation |
|---|---|---|
| Exposed API keys or secrets | Account takeover or data exposure. | Store secrets in provider/GitHub secret stores, use least-privilege keys and rotate exposed credentials. |
| Broken access control | Users may access another team's records. | Enable and test RLS; enforce authorization server-side. |
| Malicious file uploads | Malware distribution or stored XSS. | Restrict file types and size, scan uploads and use private buckets. |
| Database loss | Loss of team and task records. | Enable daily backups, keep independent exports and test restoration. |
| DDoS or traffic spikes | Service outage and unexpected bills. | Use CDN/WAF protections, rate limits, quotas and billing alerts. |
| Vendor outage | Service interruption. | Keep regular exports and document recovery and migration steps. |
| Email abuse | Spam and reputation damage. | Rate-limit email actions and configure SPF, DKIM and DMARC. |

## 7. Backup and recovery approach

- Use the managed database provider's scheduled backups and confirm retention for the selected plan.
- Create a scheduled encrypted database export to separate storage.
- Restrict backup credentials to a dedicated automation identity.
- Never commit database credentials or API secrets to Git.
- Perform a restore test at least quarterly and record the result.
- Provisional MVP targets: recovery point objective (RPO) of 24 hours and recovery time objective (RTO) of 8 hours.

## 8. Scaling and operations

- Start with the managed MVP architecture and monitor active users, database load, storage and bandwidth.
- Set billing alerts and usage limits wherever supported.
- Upgrade database or application tiers only when metrics show a sustained need.
- Add a queue for background notifications and scheduled work as usage grows.
- Review service usage and costs monthly.

## 9. Recommendation

Choose **Option A — Managed Cloud** for the initial launch. It provides a practical balance of delivery speed, managed database operations, security controls and predictable base cost for a small startup.

Start with a simple team workspace and task workflow. Review actual usage after the first month before increasing paid service tiers.

## 10. Pricing references

Prices are planning references and may change. Verify current rates, regional availability, included quotas and taxes before purchasing.

- Vercel pricing: https://vercel.com/pricing
- Supabase pricing: https://supabase.com/pricing
- Cloudflare R2 pricing: https://developers.cloudflare.com/r2/pricing/
- Resend pricing: https://resend.com/pricing
- Cloudflare Registrar pricing: https://pricing.registrar.cloudflare.com/?q=com
- UptimeRobot pricing: https://uptimerobot.com/pricing/
- GitHub pricing: https://github.com/pricing

All amounts are USD, exclude applicable taxes and usage overages, and are estimates rather than a binding quote.
