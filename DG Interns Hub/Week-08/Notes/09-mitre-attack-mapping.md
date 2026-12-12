# 9. MITRE ATT&CK Mapping for the Capstone

MITRE ATT&CK is a knowledge base of adversary tactics and techniques. A tactic describes an objective; a technique describes a way to achieve it. Mapping helps defenders describe behaviour consistently and identify detection opportunities.

## Mapping method
1. Describe what was actually done.
2. Select the tactic and technique that match the observed behaviour.
3. Confirm the technique is not being chosen merely because of a tool name.
4. Identify required telemetry and event fields.
5. Record whether an existing rule fired.
6. Document any gap and proposed detection.
7. Retest and preserve timestamped evidence.

## Illustrative mapping
| Observed activity (only if performed) | Candidate technique | Possible telemetry | Detection objective |
|---|---|---|---|
| Network service discovery scan | T1046 — Network Service Discovery | IDS, firewall, flow | Identify unusual port connection patterns |
| Remote host discovery | T1018 — Remote System Discovery | Network telemetry | Identify host-discovery behaviour |
| Repeated authentication attempts | T1110 — Brute Force | SSH/auth logs, SIEM | Alert on failure bursts and suspicious success |
| Remote service access | T1021 — Remote Services, if details match | Auth and service logs | Detect unusual remote access |
| Privilege escalation behaviour | Select exact technique after observing it | auditd and auth logs | Alert on unexpected privilege changes |

This is a guide, not proof that activities were executed. Confirm current ATT&CK descriptions before final submission.

## How a rule closes a gap
Document technique rationale, log source, required fields, rule logic, threshold/window, expected alert, safe test method, before/after result, false-positive considerations and blind spots.

## Validation vocabulary
- Not tested: no execution evidence.
- Telemetry observed: raw event exists; no alert confirmed.
- Alerted: rule produced an alert during the test.
- Validated: expected alert and context confirmed with evidence.
- Not visible: required telemetry was unavailable.

**Key takeaway:** ATT&CK mapping links attacker behaviour to defender visibility; every detection claim needs telemetry evidence.
