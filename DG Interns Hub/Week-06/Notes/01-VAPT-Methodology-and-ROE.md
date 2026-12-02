# VAPT Methodology, Scope and Rules of Engagement

## Vulnerability assessment, penetration testing and red teaming

| Activity | Main purpose | Typical approach | Output |
|---|---|---|---|
| Vulnerability assessment | Identify and prioritise weaknesses | Broad discovery, scanning and validation | Vulnerability list and remediation priorities |
| Penetration test | Demonstrate whether selected weaknesses can be exploited and what impact follows | Scoped, controlled manual and automated testing | Validated findings, evidence and remediation |
| Red-team exercise | Assess detection and response against a defined adversary objective | Goal-oriented emulation across people, process and technology | Detection gaps, attack-path observations and lessons |

A vulnerability assessment does not automatically prove exploitability. A scanner result is a lead until it has been checked. A penetration test uses controlled validation and records the impact. A red-team exercise is broader and measures the organisation's ability to detect and respond.

## Typical VAPT phases

| Phase | Activities | Deliverable |
|---|---|---|
| 1. Pre-engagement | Confirm authorisation, stakeholders, scope, objectives and constraints | Signed authorisation and Rules of Engagement |
| 2. Reconnaissance | Collect permitted information about the lab target | Asset and endpoint notes |
| 3. Discovery and enumeration | Identify reachable hosts, services, technologies and application paths | Service and attack-surface inventory |
| 4. Vulnerability analysis | Review configuration, versions, inputs and likely weaknesses | Candidate vulnerability list |
| 5. Validation / controlled exploitation | Safely verify selected issues within agreed limits | Reproducible evidence and impact |
| 6. Risk assessment | Rate likelihood and impact; calculate CVSS where appropriate | Prioritised findings |
| 7. Reporting | Explain scope, method, evidence, limitations and fixes | VAPT report |
| 8. Remediation and retest | Verify fixes and document residual risk | Retest results and closure notes |

## Scope and authorisation

Testing must be limited to explicitly approved assets, addresses, ports, applications, accounts and time windows. Written permission should identify the owner and the person authorising the work. Exclusions matter as much as inclusions. Stop if testing reaches an out-of-scope system or causes unexpected instability.

## Rules of Engagement template

| Field | Details to agree before testing |
|---|---|
| Client / lab owner | Name of system owner |
| Authorising contact | Name, role and contact method |
| Tester | Named person or team |
| Objective | What the assessment is intended to establish |
| In-scope assets | Exact IPs, hostnames, URLs and applications |
| Out-of-scope assets | Explicit exclusions and third-party services |
| Allowed techniques | Approved discovery, scanning and manual tests |
| Prohibited actions | e.g. denial of service, persistence, destructive actions, real-user phishing |
| Test window and timezone | Start/end date and time |
| Test accounts | Approved accounts and privilege levels |
| Data handling | Collection limits, redaction, storage and deletion |
| Incident / stop procedure | Who to contact and when to stop |
| Reporting | Format, severity method, recipients and due date |
| Retest | Whether retesting is authorised and under what limits |

## Lab-specific authorisation boundary

For this assignment, DVWA and Metasploitable 2 are intentionally vulnerable training systems. Keep them on a host-only network, do not bridge them to a public or office network, and do not expose their management interfaces to the internet. Scan only the lab IP addresses assigned to your own virtual machines.
