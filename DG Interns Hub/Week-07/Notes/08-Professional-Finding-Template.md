# 08 — Professional VAPT Finding Template

Use one copy of this template per independently verified finding. Do not complete severity, CVSS, or impact fields by guesswork.

## Finding details
- **Finding ID:**
- **Title:**
- **Severity:** Critical / High / Medium / Low / Informational / Pending validation
- **CVSS version and vector:**
- **CVSS score:**
- **Affected application / environment:**
- **Affected URL / endpoint:**
- **HTTP method:**
- **Affected parameter / object reference:**
- **Date observed:**
- **Tester:**

## Description
Explain the weakness, the affected functionality, the security control that failed, and the conditions required for the issue to occur.

## Preconditions and scope
- Authorised target:
- Test account / role (use aliases, not real credentials):
- Relevant application state:
- Rules-of-engagement reference:

## Proof-of-concept steps
1. Describe the initial state.
2. Describe the request sent using a lab account.
3. Describe the single controlled change made.
4. Describe the observed response.
5. Explain how the result was verified and reproduced safely.

## Evidence
- Screenshot filename(s):
- Sanitised request/response:
- Relevant response status and headers:
- Evidence location:
- Sensitive data redacted: Yes / No

## Impact
Describe realistic confidentiality, integrity, and availability consequences, including prerequisites and limitations. Avoid claiming impact that was not demonstrated.

## Remediation
Provide specific server-side fixes, validation and authorisation checks, secure defaults, and regression-test recommendations.

## References
- Relevant OWASP guidance:
- CWE reference:
- PortSwigger documentation:
- CVSS reference:

## Validation status
- [ ] Hypothesis only — not a finding.
- [ ] Reproduced in an authorised lab.
- [ ] Evidence reviewed and sanitised.
- [ ] Remediation guidance checked.
- [ ] Severity and CVSS independently justified.

## Retest
- Retest date:
- Result:
- Remaining risk:
