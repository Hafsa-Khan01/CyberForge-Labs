# Web Application Security Assessment — Week 07

**Prepared By:** Hafsa Khan  
**Programme:** DG Interns Hub — Cybersecurity Internship  
**Assessment focus:** Burp Suite Web Application Testing  
**Document type:** VAPT report source  
**Practical status:** Exercises reported completed by the learner. This source file is the report structure; populate target-specific observations and evidence from the original lab records before publishing.

---

## 1. Executive Summary
This assessment exercise practises web application testing with Burp Suite Community. The scope covers HTTP/S interception, application mapping, manual request analysis, controlled access-control testing, endpoint discovery, and professional reporting.

The learner has confirmed completion of the practical exercises. Specific vulnerability counts, severity ratings, and impact statements must be based on the actual evidence and recorded results; none are invented in this source template.

## 2. Scope and Rules of Engagement
### Intended environments
- OWASP Juice Shop running locally.
- DVWA running locally on an isolated Host-only network.
- PortSwigger Web Security Academy lab instances.
- TryHackMe Burp Suite: Repeater room.
- TestPHP only for light, non-disruptive activity within the assignment's stated scope.

### Rules
- Obtain and remain within explicit authorisation.
- Do not expose deliberately vulnerable virtual machines to the internet.
- Do not test unrelated hosts, accounts, or data.
- Avoid denial-of-service, destructive payloads, credential attacks, and high-volume requests.
- Redact credentials, cookies, tokens, and personal information.
- Stop if the target behaves unexpectedly or becomes unstable.

## 3. Methodology
1. Confirm target ownership, scope, and lab isolation.
2. Configure Burp Community and a dedicated browser profile.
3. Intercept normal application traffic and build a site map.
4. Record observed endpoints, methods, parameters, cookies, and response headers.
5. Review selected requests manually in Repeater.
6. Perform narrowly scoped Intruder tests only against local lab targets.
7. Compare endpoint discovery output with the Burp site map.
8. Validate each potential issue and document evidence.
9. Assess impact and severity only when evidence supports the claim.
10. Provide remediation and retest guidance.

## 4. Tools Used
| Tool | Purpose |
|---|---|
| Burp Suite Community | Proxy, Target, Repeater, Intruder, Decoder, Comparer |
| Dedicated browser profile | Generate and inspect lab traffic |
| OWASP Juice Shop | Local web application lab |
| DVWA | Local vulnerable web application lab |
| ffuf / gobuster / dirsearch | Controlled local endpoint discovery |
| PortSwigger Academy | Guided web security labs |
| TryHackMe | Repeater training exercise |

## 5. Application Mapping
Record the observed endpoints, methods, parameters, response status, cookie names/flags, and relevant headers for each tested target. Do not infer routes or technology that were not observed.

| Target | Endpoint | Method | Parameters | Status | Cookies (names/flags only) | Relevant headers | Observation |
|---|---|---|---|---|---|---|---|
| Local Juice Shop | Record from lab notes | Add observed value | Add observed value | Add observed value | Add observed value | Add observed value | Record actual observation |
| Local DVWA | Add observed value | Add observed value | Add observed value | Add observed value | Add observed value | Add observed value | Add actual observation |
| TestPHP (limited) | Add observed value | Add observed value | Add observed value | Add observed value | Add observed value | Add observed value | Add actual observation |

## 6. Findings
Document each finding that was reproduced in an authorised environment.

### Finding [ID] — [Title]
- **Severity:** Justify from evidence
- **CVSS v3.1 score/vector:** Add only when applicable and justified
- **Affected target/URL:**
- **Method and parameter:**
- **Description:**
- **Preconditions:**
- **Proof-of-concept steps:**
- **Evidence files:**
- **Impact:**
- **Remediation:**
- **References:**
- **Retest result:**

If a test did not identify a vulnerability, record the tested control and the observed outcome instead of inventing a finding.

## 7. Risk Summary
Populate counts only after the findings above are entered and severity is justified.

| Severity | Confirmed count |
|---|---:|
| Critical | Enter evidence-based count |
| High | Enter evidence-based count |
| Medium | Enter evidence-based count |
| Low | Enter evidence-based count |
| Informational | Enter evidence-based count |

## 8. Conclusion
Summarise the targets actually tested, practical techniques used, verified outcomes, limitations, and remediation themes. Distinguish completed testing from confirmed vulnerabilities.

## 9. Appendix
### A. Practical reference screenshots

The following images are included as **reference snapshots** from the completed practical work. They supplement the learner's practical exercises and are not intended to be a complete step-by-step audit trail.

#### Burp Proxy and HTTP traffic
![Burp Proxy intercept view](../Evidence/01-Burp-Proxy-Intercept-PortSwigger.jpeg)

![Burp HTTP history](../Evidence/08-Burp-HTTP-History-PortSwigger.jpeg)

#### Lab application context and practice
![DVWA login page](../Evidence/02-DVWA-Login-Page.jpeg)

![OWASP Juice Shop product catalogue](../Evidence/03-OWASP-Juice-Shop-Product-Catalog.jpeg)

![Juice Shop order history](../Evidence/04-Juice-Shop-Order-History.jpeg)

![Juice Shop challenge solved](../Evidence/05-Juice-Shop-Challenge-Solved.jpeg)

#### PortSwigger Academy and endpoint discovery
![PortSwigger admin functionality lab solved](../Evidence/09-PortSwigger-Admin-Functionality-Lab-Solved.jpeg)

![Repeater product request and response](../Evidence/10-Burp-Repeater-Product-Request-Response.jpeg)

![ffuf directory discovery practice output](../Evidence/11-ffuf-HackThisSite-Directory-Discovery.jpeg)

*The password-change API screenshot is kept in the Evidence folder but is not embedded here because its response contains sensitive account/password-hash data. The generic example.com screenshot is reference-only and is not presented as a personal test result.*

### B. Evidence register
| Evidence filename | Description | Target | Date |
|---|---|---|---|
| Evidence filename | Screenshot or output description | Lab target | Capture date |

### C. Test environment
- Operating system:
- Burp Community version:
- Browser:
- Lab target versions:
- Network mode:
- Testing dates:

### D. References
- PortSwigger Web Security Academy: https://portswigger.net/web-security
- Burp Suite documentation: https://portswigger.net/burp/documentation
- OWASP Web Security Testing Guide: https://owasp.org/www-project-web-security-testing-guide/
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- MITRE ATT&CK T1078 — Valid Accounts: https://attack.mitre.org/techniques/T1078/
- FIRST CVSS v3.1: https://www.first.org/cvss/v3.1/specification-document

---
**Publication note:** The report source is prepared. Add the actual lab observations, sanitised evidence, and justified risk ratings before exporting the final 12–15 page PDF.