# 8. Reporting for Executive and Technical Audiences

| Audience | Main question | Include |
|---|---|---|
| Executive | What is the business risk and what decision is needed? | Scope, overall risk, business impact, priority actions, owners, deadlines, residual risk |
| Technical | What was observed and how can it be fixed? | Asset, service, evidence, version, CVE, validation, remediation and retest |

Both reports must be accurate and consistent. Do not exaggerate certainty or bury impact in raw logs.

## Illustrative 5×5 risk matrix
Multiply likelihood (1–5) by impact (1–5). This is a discussion aid, not a CVSS calculator.

| Likelihood / Impact | 1 Insignificant | 2 Minor | 3 Moderate | 4 Major | 5 Severe |
|---|---:|---:|---:|---:|---:|
| 5 Almost certain | 5 Medium | 10 High | 15 High | 20 Critical | 25 Critical |
| 4 Likely | 4 Low | 8 Medium | 12 High | 16 Critical | 20 Critical |
| 3 Possible | 3 Low | 6 Medium | 9 Medium | 12 High | 15 High |
| 2 Unlikely | 2 Low | 4 Low | 6 Medium | 8 Medium | 10 High |
| 1 Rare | 1 Low | 2 Low | 3 Low | 4 Low | 5 Medium |

## Prioritisation
Consider exploitability, required access, exposure, asset criticality, data sensitivity, operational impact, compensating controls, evidence confidence and remediation effort.

CVSS should include its version, vector and rationale. Business context can change remediation priority. Do not invent a score if evidence is insufficient or the affected build is unknown.

**Finding format:** Title | Asset | Evidence | Affected version | CVE | Validation status | CVSS/vector | Business impact | Likelihood | Remediation | Owner | Retest result.

**Key takeaway:** Executives need decisions and engineers need actionable evidence. Risk priority must be contextual and defensible.
