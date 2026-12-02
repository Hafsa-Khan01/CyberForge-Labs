# Week 07 — Burp Suite Web Application Testing
## 9-slide presentation source

**Prepared By:** Hafsa Khan  
**Programme:** DG Interns Hub

### Slide 1 — Title
Burp Suite Web Application Testing  
Proxy • Repeater • Intruder • VAPT Reporting

### Slide 2 — Learning Objectives
- Understand intercepting proxies and HTTPS inspection.
- Map application routes and HTTP behaviour.
- Practise controlled manual request testing.
- Recognise IDOR and broken access control.
- Document findings professionally.

### Slide 3 — How Burp Proxy Works
- Browser traffic is routed through the local Burp listener.
- Requests and responses can be inspected before forwarding.
- HTTPS inspection requires trusting Burp's CA in a dedicated lab browser.
- Scope and privacy controls are essential.

### Slide 4 — Burp Community Toolkit
- Proxy: intercept and inspect traffic.
- Target: scope and site map.
- Repeater: controlled manual replay.
- Intruder: automated payload placement with Community throttling.
- Decoder, Comparer, Sequencer, Logger: supporting analysis.
- Scanner and Discover Content are not Community features.

### Slide 5 — HTTP and Application Mapping
- Methods, status codes, headers, content types, and cookies.
- HttpOnly, Secure, SameSite.
- CORS policy review.
- robots.txt, sitemap.xml, JavaScript references, forms, and parameters.
- Only record endpoints actually observed.

### Slide 6 — Repeater and Intruder
- Repeater: change one request element and compare the response.
- Intruder: Sniper, Battering ram, Pitchfork, Cluster bomb.
- Use small payload sets and rate limits.
- Keep automated testing within local authorised labs.

### Slide 7 — IDOR and Broken Access Control
- Use dedicated test accounts and lab-owned objects.
- Compare access between owners and roles.
- Validate server-side authorisation for read and write actions.
- Do not use real users' records or credentials.

### Slide 8 — Practical Evidence and Findings
Insert genuine screenshots:
- Proxy and HTTP history.
- Target site map.
- Repeater request/response.
- Intruder run against a local lab.
- Endpoint discovery output.
Add only verified findings and justified CVSS ratings.

### Slide 9 — Reporting and Takeaways
- Scope and rules of engagement.
- Reproducible proof and sanitised evidence.
- Realistic impact and remediation.
- Retest and lessons learned.
- Never report an unverified alert as a confirmed vulnerability.

---
**Presenter note:** Replace the evidence placeholders with original screenshots and update the practical summary before exporting the final 8–10 slide PowerPoint.
