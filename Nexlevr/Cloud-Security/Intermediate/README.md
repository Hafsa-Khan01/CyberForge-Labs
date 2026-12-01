# Intermediate

## Task 01 — Optimise Your Own Site

Improved the portfolio's loading behaviour and compared Lighthouse results before and after optimisation.

| Metric | Before | After |
|---|---:|---:|
| Performance | 37 | **94** |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 96 |
| SEO | 100 | 100 |
| FCP | 3.7 s | **2.5 s** |
| LCP | 6.8 s | **2.6 s** |
| TBT | 1,110 ms | **30 ms** |
| CLS | 0 | 0 |
| Speed Index | 14.1 s | **2.5 s** |

**Report:** [Task 01 — Optimise Your Own Site](Task-01/Task-01-Optimise-Your-Own-Site.md)  
**Evidence:** [Task 01 Evidence](Task-01/Evidence/)

## Task 02 — Website Launch Checklist

Reviewed the live portfolio's hosting, HTTPS, local backup, Analytics, SEO, contact links, mobile navigation and Lighthouse results. The default GitHub Pages domain is retained; no custom domain is required.

**Report:** [Task 02 — Website Launch Checklist](Task-02/Task-02-Website-Launch-Checklist.md)  
**Evidence:** [Task 02 Evidence](Task-02/Evidence/)

## Task 03 — Deploy a Full-Stack App

Built and deployed Booking Desk, a booking-request application using HTML, CSS, JavaScript, Supabase PostgreSQL and GitHub Pages. The GitHub Actions deployment completed successfully, the live form loaded, and a test submission displayed the confirmation message. Supabase reports the project and core services as healthy. The database table was created with Row Level Security enabled; a separate visual audit of the inserted test row in Table Editor remains a recommended final check.

**Live application:** [Booking Desk](https://hafsa-khan01.github.io/CyberForge-Labs/)  
**Report:** [Task 03 — Deploy a Full-Stack App](Task-03/Task-03-Deploy-a-Full-Stack-App.md)  
**Source code:** [Task 03 application](Task-03/)  
**Evidence:** [Task 03 Evidence](Task-03/Evidence/)  
**Database schema:** [Supabase schema](Task-03/supabase/schema.sql)  
**Deployment workflow:** [Deploy Booking Desk](../../../.github/workflows/deploy-booking-desk.yml)
