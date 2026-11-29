# Week 06 — Web Security and VAPT Basics

**Programme:** DG Interns Hub  
**Prepared by:** Hafsa Khan  
**Focus:** Vulnerability Assessment and Penetration Testing  
**Lab platform:** VMware Workstation with Kali Linux  
**Deadline:** 29 November 2026, 11:59 PM PKT

## Overview

Week 06 covers authorised web application security testing, common web vulnerabilities, risk assessment and remediation. The practical activities are recorded as completed based on the author's confirmation.

## Lab safety and scope

Practical work was intended for the assigned training environments only. Vulnerable virtual machines must remain on an isolated VMware Host-only network and must never be exposed through Bridged networking or to the public internet. Testing third-party systems is outside this assignment.

## Repository contents

- **Notes/** — VAPT methodology, rules of engagement, OWASP Top 10:2025, SQL injection, XSS, CSRF, command injection, file inclusion, uploads, authentication, sessions, CVSS and tool comparison.
- **Writeups/** — DVWA environment and Nmap, manual DVWA testing, ZAP review, PortSwigger SQLi labs, TryHackMe SQL Injection and scanner-versus-manual review.
- **Payloads/** — payload register structure for the required vulnerability categories.
- **VAPT Report/** — report structure covering scope, methodology, findings, risk, remediation and limitations.
- **Cheat Sheet/** — practical web security and VAPT reference.
- **Presentation/** — eight-slide presentation structure.
- **Evidence/** — original practical screenshots (image files pending upload).
- **Reports/** — weekly report and submission checklist.

## Assignment coverage

| Area | Coverage |
|---|---|
| VAPT methodology and ROE | Notes |
| OWASP Top 10:2025 | Notes |
| SQL injection, XSS and CSRF | Notes and lab writeups |
| Command injection, LFI/RFI and uploads | Notes and manual testing writeup |
| Authentication, sessions and SOC detection | Notes |
| CVSS v3.1 and tool comparison | Notes |
| DVWA, Metasploitable 2 and Nmap | Environment writeup |
| OWASP ZAP spider, active scan and alert review | ZAP writeup |
| Six manual DVWA test categories | Manual testing writeup |
| PortSwigger SQLi and TryHackMe room | Individual writeups |
| Scanner-versus-manual review | Dedicated writeup |
| Final report, presentation and cheat sheet | VAPT Report, Presentation and Cheat Sheet folders |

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

CVSS scores and vectors must reflect the actual demonstrated attack path and impact.

## Completion and evidence note

The author has confirmed that the Week 06 practical activities have been completed. The practical screenshots have been collected separately and filtered to exclude unrelated third-party target captures; the image files still need to be uploaded into **Evidence/**. Exported ZAP reports, exact host addresses, command output, individual alert details and validated payload results are not currently recorded in this repository. No scan counts, ports, vulnerabilities, false-positive decisions or CVSS scores are invented. Add the original evidence and exact observations to the relevant writeups before using them as a detailed technical assessment record.

## References

- OWASP Top 10:2025 — https://owasp.org/Top10/
- FIRST CVSS v3.1 Specification — https://www.first.org/cvss/v3-1/specification-document
- FIRST CVSS v3.1 User Guide — https://www.first.org/cvss/v3.1/user-guide
- PortSwigger Web Security Academy — https://portswigger.net/web-security
- DVWA — https://github.com/digininja/DVWA
- OWASP ZAP — https://www.zaproxy.org/docs/
- TryHackMe SQL Injection — https://tryhackme.com/room/sqlinjectionlm
