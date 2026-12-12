# 7. Purple Teaming and Detection Coverage

Purple teaming uses controlled red-team activity to improve blue-team visibility and response. Each test needs an objective, approved simulation, expected telemetry and a review of whether detection worked.

## Turning red findings into blue detections
1. Describe the exact behaviour, authorised asset and time.
2. Identify telemetry that can observe it (Snort, Sysmon, auditd, Windows Event Log).
3. Check whether existing tools generated an event or alert.
4. Identify whether the gap is collection, parsing, rule logic, thresholding or routing.
5. Define a detection hypothesis with fields, conditions and time window.
6. Test safely, capture the event and tune noise.
7. Retest and preserve before/after evidence.

## What a coverage matrix shows
It connects attack steps to ATT&CK techniques, telemetry, alert outcomes and gaps. It shows visible behaviours, missing/unhealthy data sources, techniques without detections, alert usefulness and engineering priorities.

| Attack step | ATT&CK technique | Telemetry | Alert | Gap |
|---|---|---|---|---|
| Network service discovery | T1046 — Network Service Discovery | IDS / flow | Pending test | Confirm sensor visibility |
| Repeated authentication failures | T1110 — Brute Force | Auth logs / SIEM | Pending test | Validate parsing and thresholds |
| Remote host discovery | T1018 — Remote System Discovery | Network telemetry | Pending test | Confirm event coverage |

These are examples, not claims that tests or alerts occurred. Match the technique to the actual observed behaviour.

Useful coverage measures include data-source health, detection logic exercised, alert fidelity, time from activity to alert and analyst ability to investigate.

**Key takeaway:** A detection works only when telemetry is collected, parsed, matched and delivered to the responder.
