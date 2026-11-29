# Week 06 — Web Security and VAPT Basics

**Programme:** DG Interns Hub  
**Focus:** Vulnerability Assessment and Penetration Testing  
**Tools:** Kali Linux, DVWA, Metasploitable 2, Burp Suite Community Edition and OWASP ZAP  
**Deadline:** 29 November 2026, 11:59 PM PKT

## Scope and authorisation

Testing is restricted to intentionally vulnerable systems owned or explicitly authorised for this exercise. DVWA and Metasploitable 2 must run on an isolated Host-only network. Do not expose vulnerable VMs to the public internet or test third-party systems.

Record actual observations only. Scanner alerts require manual validation. Do not claim a finding, screenshot, score, scan result or completion badge unless it was observed and recorded.

## Contents

- Notes — VAPT methodology, ROE, OWASP Top 10, SQL injection, XSS, CSRF, command injection, file inclusion, uploads, authentication, sessions, CVSS and tools.
- Writeups — two individual PortSwigger SQLi labs and the TryHackMe SQL Injection room.
- Findings — validated findings register and scanner-versus-manual comparison.
- Payloads — payload register with Payload, Vulnerability, DVWA Level and Result columns.
- VAPT Report — 8–10 page report after practical results are available.
- Cheat Sheet — web testing and remediation reference (minimum 12 entries).
- Evidence — original screenshots from the actual lab.
- Presentation — 8-slide presentation.

## Assignment coverage

| Requirement | What the submission must contain |
|---|---|
| VA vs pentest vs red team | Purpose, differences and outputs |
| VAPT methodology | Pre-engagement, scope, discovery, analysis, validation, reporting and retesting |
| Scope and ROE | Written authorisation, assets, exclusions, permitted tests, test window, rate limits, data handling, contacts and stop conditions |
| OWASP Top 10 | Current 2025 categories listed below |
| SQL injection | In-band, blind and time-based concepts; prepared-statement prevention |
| XSS and CSRF | Reflected, stored and DOM XSS; CSRF controls |
| Other vulnerabilities | Command injection, LFI/RFI and unrestricted uploads |
| Authentication and sessions | Common weaknesses and SOC detection opportunities |
| CVSS v3.1 | Base metrics, severity bands and three scores for actual validated findings |
| Tool comparison | Burp Suite, ZAP, Nmap, Nikto, sqlmap and Hydra |
| PortSwigger | Two SQLi lab writeups, separately |
| TryHackMe | SQL Injection room writeup, subject to account access |
| Isolated lab | Kali, DVWA and Metasploitable 2 on Host-only network; record actual IPs and service discovery |
| OWASP ZAP | Spider, active scan, HTML report and review of top alerts/false positives |
| Manual DVWA | At least six checks: SQLi, reflected XSS, stored XSS, command injection, file upload and authentication/brute-force control |
| Comparison | Half-page scanner-versus-manual analysis based on actual observations |
| Final submission | 8–10 page VAPT report, 8-slide presentation and cheat sheet |

## OWASP Top 10:2025

1. A01:2025 — Broken Access Control
2. A02:2025 — Security Misconfiguration
3. A03:2025 — Software Supply Chain Failures
4. A04:2025 — Cryptographic Failures
5. A05:2025 — Injection
6. A06:2025 — Insecure Design
7. A07:2025 — Authentication Failures
8. A08:2025 — Software or Data Integrity Failures
9. A09:2025 — Security Logging and Alerting Failures
10. A10:2025 — Mishandling of Exceptional Conditions

## CVSS v3.1 severity bands

| Rating | Score |
|---|---:|
| None | 0.0 |
| Low | 0.1–3.9 |
| Medium | 4.0–6.9 |
| High | 7.0–8.9 |
| Critical | 9.0–10.0 |

CVSS vectors must be based on the actual demonstrated attack path and impact. Do not assign generic scores to vulnerability names.

## Evidence and report rules

- Save original screenshots in Evidence and reference them from the relevant writeup.
- Record tool versions, lab network mode, local target addresses, DVWA security level and test date.
- Include request/response details and the exact observed result for each manual test.
- Distinguish confirmed findings, false positives and unverified scanner alerts.
- Redact credentials, tokens and unrelated personal information.
- Never fabricate a scan count, target address, successful exploit, screenshot or completion status.

## References

- OWASP Top 10:2025 — https://owasp.org/Top10/
- FIRST CVSS v3.1 Specification — https://www.first.org/cvss/v3-1/specification-document
- FIRST CVSS v3.1 User Guide — https://www.first.org/cvss/v3.1/user-guide
- PortSwigger Web Security Academy — https://portswigger.net/web-security
- DVWA — https://github.com/digininja/DVWA
- OWASP ZAP — https://www.zaproxy.org/docs/
- TryHackMe SQL Injection — https://tryhackme.com/room/sqlinjectionlm

## Completion record

Theory and submission documentation can be prepared in advance. Practical testing, screenshots, scan results, validated findings, CVSS scores and final submission should only be marked complete after the work has actually been performed and reviewed.
