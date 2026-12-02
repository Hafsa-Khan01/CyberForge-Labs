# CVSS v3.1 and Risk Rating

CVSS communicates vulnerability severity. The Base score reflects intrinsic characteristics; Temporal metrics reflect changing exploit/remediation conditions; Environmental metrics reflect the organisation's context.

## Base metrics

| Metric | Values | Meaning |
|---|---|---|
| Attack Vector (AV) | N / A / L / P | Network, Adjacent, Local or Physical |
| Attack Complexity (AC) | L / H | Low or High |
| Privileges Required (PR) | N / L / H | None, Low or High |
| User Interaction (UI) | N / R | None or Required |
| Scope (S) | U / C | Unchanged or Changed |
| Confidentiality (C) | N / L / H | None, Low or High |
| Integrity (I) | N / L / H | None, Low or High |
| Availability (A) | N / L / H | None, Low or High |

## Severity bands

| Score | Rating |
|---:|---|
| 0.0 | None |
| 0.1–3.9 | Low |
| 4.0–6.9 | Medium |
| 7.0–8.9 | High |
| 9.0–10.0 | Critical |

## Worked scoring examples (hypothetical training scenarios)

These examples demonstrate scoring logic only. They are not findings from the Week 06 lab.

| Scenario | Vector | Score | Rating |
|---|---|---:|---|
| Unauthenticated network SQL injection with high confidentiality and integrity impact, no availability impact, unchanged scope | CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N | 9.1 | Critical |
| Reflected XSS requiring a victim to follow a crafted link, with low confidentiality and integrity impact, unchanged scope | CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:L/A:N | 6.1 | Medium |
| Local file read requiring low privileges, with low confidentiality impact only, unchanged scope | CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N | 3.3 | Low |

Do not copy these scores onto real findings without matching the observed exploit prerequisites and impact. CVSS is not a substitute for business risk analysis. Record the rationale for every metric and use the FIRST calculator/specification to verify vectors.
