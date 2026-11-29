# Manual DVWA Testing

**Status:** Not started  
**Target:** Local DVWA only

Record at least six tests across the assignment's required categories. Keep each test within the isolated lab.

| Test ID | Category | DVWA security level | Input / action | Request and response evidence | Observed impact | Fix | CVSS v3.1 |
|---|---|---|---|---|---|---|---|
| T01 | SQL injection | [level] | [actual test] | [evidence] | [observed] | Parameterised queries | [vector/score] |
| T02 | Reflected XSS | [level] | [actual test] | [evidence] | [observed] | Context-aware output encoding | [vector/score] |
| T03 | Stored XSS | [level] | [actual test] | [evidence] | [observed] | Safe output handling and sanitisation where needed | [vector/score] |
| T04 | Command injection | [level] | [actual test] | [evidence] | [observed] | Avoid shell; safe process APIs | [vector/score] |
| T05 | File upload | [level] | [actual test] | [evidence] | [observed] | Content validation and non-executable storage | [vector/score] |
| T06 | Brute force / authentication | [level] | [actual test] | [evidence] | [observed] | Rate limiting, MFA and monitoring | [vector/score] |

Do not fill the result, impact or CVSS cells until the test has actually been run and its evidence reviewed.
