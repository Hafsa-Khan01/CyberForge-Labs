# DG Interns Hub — Week 08
## Network VAPT and Purple-Team Capstone

**Batch:** 15th October 2026  
**Learner:** Hafsa Khan  
**Theme:** Network penetration testing, vulnerability assessment, SOC telemetry and purple-team detection engineering.

---

## Week overview

Week 8 brings offensive assessment and defensive monitoring together. The workflow is to enumerate an authorised vulnerable host, assess suspected weaknesses, safely validate approved findings in an isolated lab, observe the same activity through network and endpoint telemetry, improve missed detections, and report the results.

**Safety boundary:** Metasploitable and other vulnerable systems must remain on Host-only or isolated NAT networking. Obtain permission, snapshot before tests, avoid destructive actions, never run live malware on the host and restore the VM afterwards. Do not publish credentials, keys, tokens, personal data or sensitive session output.

## Folder map

| Folder / file | Contents |
|---|---|
| `Notes/` | Nine separate theoretical question-and-answer documents |
| `Writeups/` | Individual writeups for the five assigned TryHackMe rooms |
| `Findings/` | Nmap output, scanner comparison, validation proof, SOC alerts and restoration evidence |
| `Detections/` | Snort and Wazuh/Splunk detection logic, rationale and validation |
| `Cheat Sheet/` | Detection coverage matrix with 15 attack-step rows |
| `Capstone/` | Final report, slide deck, five-minute demo and 90-day roadmap |
| `README.md` | This single main Week 8 guide and submission index |

---

## 1. Theoretical learning — Notes

The nine separate answers are saved in `Notes/`:

1. **Network pentest methodology (PTES):** phases, objectives and free tools.
2. **Nmap NSE and service/version enumeration:** converting scan evidence into suspected CVEs; Metasploitable FTP example.
3. **Metasploit architecture:** exploit, auxiliary, payload and post modules; msfconsole workflow; Meterpreter.
4. **Vulnerability scanning vs exploitation:** false positives, authenticated and unauthenticated scans, human validation.
5. **Linux privilege escalation concepts:** SUID, sudo policy and cron-job security, conceptual only.
6. **Password attacks and defences:** online vs offline guessing, Hydra, Hashcat, John, MFA, throttling and password hashing.
7. **Purple teaming:** turning red-team observations into blue-team detections and coverage analysis.
8. **Reporting and risk:** executive vs technical reports and an illustrative likelihood-impact matrix.
9. **MITRE ATT&CK:** mapping observed behaviour to techniques and detection objectives.

## 2. TryHackMe practical learning — Writeups

Separate writeup files are provided for:

| Room | Room link |
|---|---|
| Further Nmap | https://tryhackme.com/room/furthernmap |
| Nmap Live Host Discovery | https://tryhackme.com/room/nmap01 |
| Nmap Basic Port Scans | https://tryhackme.com/room/nmap02 |
| Metasploit: Introduction | https://tryhackme.com/room/metasploitintro |
| Vulnversity | https://tryhackme.com/room/vulniversity |

Check the room's current free/access status in the account before starting. Writeups should contain the learner's own observations, task completion, commands, outputs, screenshots, challenges and lessons. Do not publish flags or answers where platform rules prohibit sharing.

## 3. Network enumeration — Findings

The authorised Metasploitable 2 assessment records:

- Full TCP port and service discovery using the assigned Nmap methodology.
- Service names and observed product/version banners.
- Candidate CVEs researched against the exact product build and vendor references.
- Whether a relevant Metasploit module is available locally.
- Confidence level and evidence for each suspected weakness.

Required findings table:

| Port/service | Observed version | Suspected CVE(s) | Metasploit module available? | Evidence / confidence |
|---|---|---|---|---|
| FTP | Record observed banner | Verify applicability; e.g. CVE-2011-2523 only for the affected vsftpd build | Verify locally | Nmap output |
| SMB/Samba | Record observed banner | Verify against exact Samba build/configuration | Verify locally | Nmap output |
| IRC | Record observed banner | Verify exact UnrealIRCd build/provenance | Verify locally | Nmap output |
| distccd | Record observed service/version | Research exact version and exposure | Verify locally | Nmap output |
| Other discovered services | Record actual result | Research individually | Verify locally | Nmap output |

A banner match is a lead, not proof of a vulnerability. Backported patches, altered builds and configuration can change applicability. Do not infer CVEs from port numbers.

## 4. Vulnerability scanner comparison

The report compares one selected scanner (Greenbone/OpenVAS Community or Nessus Essentials) with manual enumeration. It should explain:

- Findings present in both sources.
- Scanner-only findings and manual-only findings.
- False-positive/false-negative possibilities.
- Authenticated or unauthenticated scan mode.
- Scanner version, target identity, scan profile and timestamp.
- Why the final report uses human-reviewed evidence rather than copying scanner output.

## 5. Controlled validation

Only the two specifically authorised lab validations belong here. For each, preserve:

- Module identifier and Framework version.
- Target lab asset label and approved options (never secrets).
- Session type, if a session was established.
- Minimal identity/hostname proof, where permitted.
- Timestamp, screenshot and test limitations.
- VM snapshot restoration confirmation.

No destructive post-exploitation actions or persistence. Close sessions and restore the baseline snapshot. A module's existence does not prove exploit success.

## 6. Purple-team telemetry and detection

The purple-team exercise correlates approved Nmap discovery, controlled authentication-failure simulation and one approved Atomic test with available sensors.

| Activity | Potential telemetry | What to record |
|---|---|---|
| Network discovery / scan | Snort, firewall or network flow | Timestamp, source/destination, rule/alert and packet evidence |
| SSH authentication failures | Linux auth logs, auditd and SIEM | Failure events, source, count/window and resulting alert |
| Windows Atomic test | Sysmon, Windows Event Log and SIEM | Atomic test identifier, event details, alert and test cleanup |

For each activity include the exact timestamp with timezone, source, relevant event/alert text, whether an existing detection fired, screenshot filename and any visibility gap. Record “not visible” or “no alert” when that is what the evidence shows.

## 7. Detection gap closure

The two detection deliverables are:

1. **Snort rule:** network behaviour detection, with rule rationale, protocol/direction, conditions, SID/revision, required variables, expected alert and safe retest evidence.
2. **Wazuh or Splunk rule:** endpoint/authentication detection, with log source, parsed fields, match conditions, threshold/window, severity, ATT&CK mapping, routing and retest evidence.

Document the before-and-after result, false-positive considerations, telemetry prerequisites and limitations. A rule file existing is not the same as a validated alert.

## 8. Detection coverage matrix

The `Cheat Sheet/` matrix contains at least 15 rows connecting:

**Attack Step → ATT&CK Technique → Telemetry Source → Alert Seen? → Detection Gap**

Update each row from actual test evidence. Distinguish “alerted”, “telemetry observed only”, “not visible” and “not tested”. Technique mapping must match the behaviour actually observed.

## 9. Capstone deliverables

### PDF report — 15–20 pages
- Part A: scope, methodology, network findings, evidence, validation status and justified CVSS scores.
- Part B: telemetry timeline, coverage matrix, detection rules, alerts and gaps.
- Part C: lessons learned and personal 90-day learning roadmap.
- Include limitations, evidence index, remediation recommendations and retest criteria.

### Presentation — 10–12 slides
1. Title and learning objectives
2. Scope, authorisation and lab architecture
3. PTES methodology
4. Nmap discovery and service inventory
5. Vulnerability scanner comparison
6. Validated findings and risk
7. Purple-team test workflow
8. Telemetry and alert timeline
9. Detection coverage matrix
10. New rules and validation
11. Lessons learned and remediation
12. 90-day roadmap and conclusion

### Five-minute OBS demo
- 0:00–0:40 — isolated lab, scope and safety.
- 0:40–1:30 — service enumeration evidence.
- 1:30–2:20 — one evidence-backed finding.
- 2:20–3:40 — matching telemetry and existing detection.
- 3:40–4:30 — new rule and retest evidence.
- 4:30–5:00 — remediation and lessons learned.

Add the final report, presentation and demo link in `Capstone/`.

## 10. 90-day learning roadmap

| Period | Focus | Practice and outcome |
|---|---|---|
| Days 1–30 | Network assessment | Repeat safe enumeration, verify exact versions/advisories and produce reproducible findings |
| Days 31–60 | Detection engineering | Improve Snort signatures, endpoint telemetry, SIEM parsing and alert tuning |
| Days 61–90 | Purple-team workflow | Run scoped simulations, correlate events, map ATT&CK techniques and present a tested detection story |

Review progress weekly and record practical evidence, not only course completion.

## 11. LinkedIn activity

### Concept post
**What I learned by detecting my own attack**
- Enumeration creates hypotheses; it does not automatically prove a vulnerability.
- Scanner output needs manual review and context.
- Endpoint and network telemetry show different parts of an activity.
- A detection rule must be tested against real lab telemetry.
- Purple teaming turns gaps into measurable defensive improvements.

Publish in your own words and only describe activities supported by your work.

### Final post
Summarise the eight-week learning journey, key technical skills, capstone report and demo link. Tag DG Interns Hub. Do not expose lab credentials, private IP details that should remain confidential, or sensitive screenshots.

## 12. Final submission checklist

- [ ] Notes: all nine question-answer documents reviewed.
- [ ] Writeups: five room writeups contain personal observations and completion evidence.
- [ ] Findings: actual scan output, scanner comparison, validation proof and restoration evidence attached.
- [ ] Detections: Snort and Wazuh/Splunk rules documented and retested.
- [ ] Cheat Sheet: 15+ rows updated with actual outcomes.
- [ ] Capstone: 15–20 page PDF, 10–12 slides and five-minute demo link.
- [ ] LinkedIn: concept post and final journey post.
- [ ] GitHub: no passwords, API keys, tokens or personal data.
- [ ] Drive: upload the Week 8 folder under `DG Interns Hub` and share the required folder link.
- [ ] Assessment form: answer weekly learning, challenges, solutions and completed-task questions truthfully.
- [ ] Submit before **13 December 2026, 11:59 pm**.

**Evidence integrity:** Practical completion is based on the learner's actual lab work. Preserve original screenshots, logs, scanner exports and recordings. Do not fabricate CVEs, CVSS scores, timestamps, successful sessions, alerts, room completion or rule validation. If a result is unavailable, state the limitation accurately.

## Repository

https://github.com/Hafsa-Khan01/CyberForge-Labs/tree/main/DG%20Interns%20Hub/Week-08
