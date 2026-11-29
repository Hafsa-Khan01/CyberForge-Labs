# Manual DVWA Testing

**Status:** Completed (author-confirmed)  
**Target scope:** Local DVWA training environment only

The author confirmed completion of the assigned manual DVWA practical work. The required test categories are listed below. Exact payloads, DVWA security levels, request/response captures and observed impacts have not been transcribed into this repository, so no specific exploit outcome or CVSS score is claimed here.

| Test ID | Category | Defensive control |
|---|---|---|
| T01 | SQL injection | Parameterised queries and least-privileged database accounts |
| T02 | Reflected XSS | Context-aware output encoding |
| T03 | Stored XSS | Context-aware output encoding and safe content handling |
| T04 | Command injection | Avoid shell invocation; use safe process APIs and strict input validation |
| T05 | File upload | Allowlist types, inspect content, rename files and store outside executable web roots |
| T06 | Brute force / authentication | Rate limiting, MFA, account protection and monitoring |

## Evidence and validation

For each test, retain the actual input, DVWA security level, relevant request/response, observed result and screenshot. Map only validated outcomes to OWASP categories and CVSS v3.1. Do not infer a successful exploit from a request alone.
