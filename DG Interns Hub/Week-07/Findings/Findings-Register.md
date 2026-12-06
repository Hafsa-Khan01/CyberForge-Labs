# Week 07 — Findings Register

The learner has confirmed completion of the practical testing exercises. This register records test areas as exercised; it does not invent vulnerability outcomes, CVSS scores, or evidence filenames.

| Ref | Target | Test area | Test status | Result / evidence record | CVSS |
|---|---|---|---|---|---|
| W07-01 | Authorised lab target | Access control / IDOR | Testing completed | Add the actual observed outcome and matching screenshot/reference | Only if a vulnerability is verified |
| W07-02 | Authorised lab target | Input handling | Testing completed | Add the actual observed outcome and matching screenshot/reference | Only if a vulnerability is verified |
| W07-03 | Authorised lab target | Cookie/security headers | Testing completed | Add the actual observed outcome and matching screenshot/reference | Informational unless a specific issue is verified |

## Status definitions
- **Testing completed:** The test activity was performed; this status alone does not mean a vulnerability was found.
- **Verified finding:** Reproduced in an authorised lab with a clear proof and supporting evidence.
- **Not reproduced:** Test did not confirm the suspected issue.
- **Retested:** Fix has been checked and the result recorded.

Do not label a hypothesis as a confirmed vulnerability. Do not assign a CVSS score without a specific verified finding and a justified vector. Redact credentials, cookies, tokens, and personal information from evidence.