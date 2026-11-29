# Web Security and VAPT Cheat Sheet

| # | Area | Quick reference |
|---:|---|---|
| 1 | Lab isolation | Use host-only networking for vulnerable VMs; do not bridge to public networks. |
| 2 | Host discovery | `nmap -sn <lab-subnet>` |
| 3 | Service/version scan | `nmap -sV <lab-target>` |
| 4 | Targeted ports | `nmap -sV -p <ports> <lab-target>` |
| 5 | HTTP headers | `curl -I http://<lab-target>/` |
| 6 | Web proxy | Configure browser proxy to Burp or ZAP and install the lab-only CA certificate if HTTPS inspection is required. |
| 7 | Request review | Inspect method, path, parameters, cookies, headers and response in proxy history. |
| 8 | SQLi prevention | Use parameterised queries; never concatenate untrusted input into SQL. |
| 9 | XSS prevention | Context-aware output encoding and safe DOM APIs. |
| 10 | CSRF prevention | Anti-CSRF tokens, SameSite cookies and origin checks. |
| 11 | Upload security | Allowlist types, inspect content, rename files and store outside executable web roots. |
| 12 | Session security | HTTPS, Secure/HttpOnly/SameSite cookies, rotation and expiry. |
| 13 | ZAP scanning | Confirm target scope; spider first; active scan only against the authorised lab target. |
| 14 | Evidence | Save request/response, timestamp, target, tool/version and screenshot with sensitive data redacted. |
| 15 | Risk rating | Record CVSS v3.1 vector, score, metric rationale and business context. |
| 16 | Validation | Reproduce safely, compare expected and observed behaviour, and distinguish confirmed issues from scanner alerts. |

All commands and checks are for the isolated authorised lab only.
