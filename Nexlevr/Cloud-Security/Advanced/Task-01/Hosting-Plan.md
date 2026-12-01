# HackingBird — Hosting & Infrastructure Plan

**Prepared by:** Hafsa Khan  
**NEXLEVR Cloud Security Internship — Advanced Quest 1**  
**Project type:** Mock startup infrastructure plan

## 1. Startup overview

**HackingBird** is a planned cybersecurity learning and practice platform. Its goal is to help learners understand how attacks work, how systems are defended and how security incidents are detected and investigated.

The platform will cover four connected domains:

- **Offensive Security (Red Team):** ethical hacking foundations, reconnaissance, web application security, vulnerability assessment and penetration-testing labs using authorised targets.
- **Defensive Security (Blue Team):** system hardening, network defence, endpoint security, log analysis, threat detection and incident response.
- **Security Operations Centre (SOC):** analyst workflows, alert triage, SIEM investigations, event correlation, incident documentation and escalation exercises.
- **Purple Team:** guided exercises that connect offensive techniques with defensive detections, helping learners validate controls and improve detection coverage.

Additional platform features are planned to include learning paths, lessons, quizzes, CTF challenges, browser-based exercises, learner profiles, progress tracking and achievements.

This document is an infrastructure plan. It does not claim that the production platform or its labs have already been built.

**Initial sizing assumptions:** approximately 500 registered learners, up to 100 monthly active learners, a small team, modest course-file storage and limited concurrent lab sessions. These are planning assumptions, not measured traffic.

## 2. Core requirements

- Public website and responsive learner dashboard.
- Authentication, learner profiles, course enrolments and progress records.
- Learning paths for offensive security, defensive security, SOC and purple-team topics.
- Relational database for accounts, courses, scores, lab sessions and progress.
- Object storage for course files, lab instructions, evidence templates and downloads.
- Transactional email for verification, password resets and notifications.
- CTF challenge engine with submissions, scoring and hints.
- SOC simulation content using safe, prepared logs and alert scenarios.
- Automated deployment, backups, monitoring, logging and security controls.
- Isolated practical lab environments that cannot access production systems or other learners' sessions.

## 3. Hosting options

| Option | Typical setup | Advantages | Trade-offs |
|---|---|---|---|
| A — Managed cloud (recommended) | Vercel + Supabase + Cloudflare R2 + Resend | Fast setup, managed database/auth, straightforward deployments and low operations overhead. | Multiple vendors to manage; usage limits and vendor dependencies need monitoring. |
| B — Single VPS | One VPS running web app, API and PostgreSQL, with external mail | More control and potentially lower base compute cost. | Team owns patching, database maintenance, backups, scaling and firewalling; single-server failure risk. |
| C — Major cloud provider | Managed app, database, object storage, email and monitoring services | Broad service range, granular networking and mature scaling options. | More configuration and billing complexity; easy to over-provision for a small startup. |

## 4. Recommended architecture

| Component | Recommended service | Purpose |
|---|---|---|
| Frontend / web app | Vercel Pro | Production hosting, HTTPS, Git integration and preview deployments. |
| Application/API | Server-side application/API layer | Protected operations; privileged operations stay server-side. |
| Authentication and database | Supabase Pro | Managed PostgreSQL, authentication and database APIs; apply row-level security (RLS). |
| File storage | Cloudflare R2 | Course assets, challenge files and lab downloads; private buckets and short-lived signed URLs for restricted files. |
| Transactional email | Resend Free initially | Verification and transactional notifications; upgrade when volume requires it. |
| Domain and DNS | Cloudflare Registrar and DNS | Domain registration and DNS management; enable registrar lock and MFA where available. |
| Source control and CI/CD | GitHub + GitHub Actions | Tests and deployment on approved branch updates. |
| Uptime monitoring | UptimeRobot Free | HTTP checks and email alerts. |
| Practical labs | Separate disposable lab compute | Isolated, time-limited lab sessions with strict egress controls and resource quotas. |
| SOC practice data | Prepared datasets and isolated lab telemetry | Safe log and alert investigation exercises without exposing production telemetry. |

**Request flow:** Learner browser → Vercel-hosted web app → protected application/API operations → Supabase identity and PostgreSQL. Course and challenge files are delivered from private R2 storage through controlled access. Resend sends transactional email. GitHub Actions deploys approved changes. UptimeRobot checks the public application. Practical labs and SOC exercises run separately from the production application and database.

## 5. Monthly cost estimate

The accompanying CSV contains the itemised estimate. The recommended managed setup is approximately **USD 45.93/month** before taxes and usage overages, excluding practical-lab compute.

Assumptions behind this estimate:

- Vercel Pro: USD 20/month for one deploying seat.
- Supabase Pro: USD 25/month for the first project.
- Cloudflare R2: USD 0 while within the included 10 GB-month free allowance.
- Resend Free and UptimeRobot Free: USD 0 at the stated starter allowances.
- GitHub Actions: USD 0 assumption for a public repository using standard runners.
- .com domain: USD 11.17/year, equivalent to approximately USD 0.93/month.

A lean prototype can start near USD 0.93/month plus any lab compute by using eligible free tiers. Free tiers are not a long-term production guarantee. Review service limits, backup retention and inactivity policies before launch.

## 6. Security risks and mitigations

| Risk | Potential impact | Mitigation |
|---|---|---|
| Exposed API keys or secrets | Account takeover or data exposure. | Store secrets in provider/GitHub secret stores; use least-privilege keys; rotate exposed credentials. |
| Broken access control or weak RLS | Learners may view or change other users' records. | Enable and test RLS policies; enforce authorization server-side; add negative access tests. |
| Lab escape or cross-tenant access | A learner may reach another lab or production systems. | Use isolated networks, disposable VMs/containers, no production credentials, strict egress rules and resource quotas. |
| Unsafe offensive exercises | Testing may affect systems outside the intended scope. | Use purpose-built targets, explicit scope, isolated networks and clear rules of engagement. |
| SOC data containing sensitive information | Exposure of real personal or operational data. | Use sanitised or synthetic datasets for training; restrict access and retention. |
| Malicious uploads | Malware distribution or stored XSS. | Restrict file types and size, scan uploads, use private buckets and safe download headers. |
| Database loss or ransomware | Loss of learner progress and course data. | Enable daily backups, maintain independent encrypted exports, test restoration and limit backup access. |
| DDoS or traffic spikes | Service outage and unexpected bills. | Use CDN/WAF protections, rate limits, spend alerts, quotas and incident procedures. |
| Vendor outage or lock-in | Service interruption or difficult migration. | Keep regular exports, document recovery steps and use portable formats/APIs where practical. |
| Email abuse | Spam, reputation damage or privacy leakage. | Rate-limit email actions, use SPF/DKIM/DMARC and generic authentication responses. |

## 7. Backup and recovery approach

- Use the managed database provider's daily backups and confirm retention for the selected plan.
- Create a scheduled encrypted database export to a separate storage account or bucket; do not rely on one provider only.
- Version or protect important course assets in object storage and document the restore procedure.
- Restrict backup credentials to a dedicated automation identity and never commit them to Git.
- Perform a restore test at least quarterly and record the result.
- Provisional MVP targets: recovery point objective (RPO) of 24 hours and recovery time objective (RTO) of 8 hours. Revise after a business impact analysis.

## 8. Scaling and operations

- Start with the managed MVP architecture and monitor active users, database load, storage, bandwidth and lab concurrency.
- Set billing alerts and usage limits wherever supported; review invoices monthly.
- Move to larger database or application tiers only when metrics show a sustained need.
- Scale practical labs independently so a lab spike cannot take down learner accounts.
- Add a queue for lab provisioning and asynchronous tasks before introducing high concurrency.
- Begin SOC simulations with prepared log datasets; add live telemetry collection only when access, privacy, retention and isolation controls are ready.

## 9. Recommendation

Choose **Option A — Managed Cloud** for the initial launch. It provides the best balance of delivery speed, managed database operations, security controls and predictable base cost for a small startup.

Build the learning experience around four connected tracks: offensive security, defensive security, SOC operations and purple-team validation. Keep lab compute separate and treat its cost as a variable budget line until concurrent sessions and lab resource profiles are known. Review actual usage after the first month before increasing paid tiers.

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
