# Web Application Security Assessment — Week 07

**Prepared By:** Hafsa Khan  
**Programme:** DG Interns Hub — Cybersecurity Internship  
**Assessment focus:** Burp Suite Web Application Testing  
**Document type:** VAPT report source  
**Assessment status:** Practical results and findings must be populated from verified lab evidence.

---

## 1. Executive Summary
This assessment exercise is designed to practise web application testing with Burp Suite Community. The work covers HTTP/S interception, application mapping, manual request analysis, controlled access-control testing, and professional reporting.

The final executive summary must be updated after the authorised practical exercises. No confirmed vulnerability is asserted in this source document.

## 2. Scope and Rules of Engagement
### Intended environments
- OWASP Juice Shop running locally.
- DVWA running locally on an isolated Host-only network.
- PortSwigger Web Security Academy lab instances.
- TryHackMe Burp Suite: Repeater room, subject to current free-access confirmation.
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
| Tool | Purpose | Use record |
|---|---|---|
| Burp Suite Community | Intercepting proxy, Repeater, Intruder, Decoder, Comparer | Populate after use |
| Browser / dedicated profile | Generate and inspect lab traffic | Populate after setup |
| OWASP Juice Shop | Local web application lab | Populate local version/port |
| DVWA | Local vulnerable web application lab | Populate local version/port |
| ffuf / gobuster / dirsearch | Controlled local endpoint discovery | Record selected tool and wordlist |
| PortSwigger Academy | Guided web security labs | Record labs completed |
| TryHackMe | Repeater training room | Confirm access and progress |

## 5. Application Mapping
Complete one table per target. Record observed values only; do not infer unseen routes or technologies.

| Target | Endpoint | Method | Parameters | Status | Cookies (names/flags only) | Relevant headers | Observation |
|---|---|---|---|---|---|---|---|
| Local Juice Shop | Pending | Pending | Pending | Pending | Pending | Pending | Not yet recorded |
| Local DVWA | Pending | Pending | Pending | Pending | Pending | Pending | Not yet recorded |
| TestPHP (limited) | Pending | Pending | Pending | Pending | Pending | Pending | Not yet recorded |

## 6. Findings
No vulnerability should be listed as confirmed until reproduced in an authorised environment and supported by evidence. Duplicate this section for each verified finding.

### Finding [ID] — [Title]
- **Severity:** Pending validation
- **CVSS v3.1 score/vector:** Pending evidence and justification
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

## 7. Risk Summary
Populate this chart only after findings are verified and severity is justified.

| Severity | Confirmed count |
|---|---:|
| Critical | 0 recorded |
| High | 0 recorded |
| Medium | 0 recorded |
| Low | 0 recorded |
| Informational | 0 recorded |

*Zero recorded means no findings have been entered into this report source yet; it does not mean the targets are vulnerability-free.*

## 8. Conclusion
Complete after practical work. Summarise the actual testing performed, verified outcomes, limitations, and the most important remediation themes. Do not describe planned work as completed.

## 9. Appendix
### A. Evidence register
| Evidence filename | Description | Target | Date |
|---|---|---|---|
| Pending | Add original screenshot filename | Pending | Pending |

### B. Test environment
- Operating system:
- Burp Community version:
- Browser:
- Lab target versions:
- Network mode:
- Testing dates:

### C. References
- PortSwigger Web Security Academy: https://portswigger.net/web-security
- Burp Suite documentation: https://portswigger.net/burp/documentation
- OWASP Web Security Testing Guide: https://owasp.org/www-project-web-security-testing-guide/
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- MITRE ATT&CK T1078 — Valid Accounts: https://attack.mitre.org/techniques/T1078/
- FIRST CVSS v3.1: https://www.first.org/cvss/v3.1/specification-document

---
**Publication note:** Export the final 12–15 page PDF only after replacing pending fields with actual evidence, findings, screenshots, and justified risk ratings.
