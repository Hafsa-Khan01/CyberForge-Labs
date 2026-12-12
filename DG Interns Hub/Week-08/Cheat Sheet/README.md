# Week 08 — Detection Coverage Matrix

Planning baseline: update every row using actual test outcomes. Pending means no alert result is claimed. Confirm technique mapping against observed behaviour and current ATT&CK descriptions.

| # | Attack Step | ATT&CK Technique | Telemetry Source | Alert Seen? | Detection Gap |
|---:|---|---|---|---|---|
| 1 | ICMP host discovery | T1018 — Remote System Discovery (if matching) | Snort / flow | Pending | Confirm sensor visibility |
| 2 | TCP SYN port scan | T1046 — Network Service Discovery | Snort / firewall | Pending | Define scan threshold |
| 3 | TCP connect scan | T1046 — Network Service Discovery | Snort / firewall | Pending | Distinguish normal bursts |
| 4 | Service/version enumeration | T1046 — Network Service Discovery | Snort / flow | Pending | Correlate probes |
| 5 | FTP service interaction | Map only if observed behaviour qualifies | Snort / FTP logs | Pending | Enable protocol visibility |
| 6 | SMB share enumeration | T1135 — Network Share Discovery (if applicable) | SMB logs / IDS | Pending | Collect share events |
| 7 | SSH authentication failures | T1110 — Brute Force | Linux auth logs / SIEM | Pending | Threshold and source context |
| 8 | Successful login after failures | T1078 — Valid Accounts (if confirmed) | Linux auth logs / SIEM | Pending | Correlate failure-to-success |
| 9 | Remote service access | T1021 — Remote Services (if matching) | Auth / endpoint logs | Pending | Baseline expected access |
| 10 | Process after remote login | Map exact behaviour after observation | Sysmon / auditd | Pending | Join login and process events |
| 11 | Privilege change | T1548 (only if behaviour matches) | auditd / auth logs | Pending | Monitor unexpected privilege use |
| 12 | Cron/scheduled-task modification | T1053 — Scheduled Task/Job (if matching) | auditd / file integrity | Pending | Monitor protected task files |
| 13 | Atomic test execution | Map to documented Atomic behaviour | Sysmon / Windows Event Log | Pending | Verify required event IDs |
| 14 | Suspicious outbound connection | T1071 (only if protocol use matches) | Snort / firewall / endpoint | Pending | Add process/destination context |
| 15 | Detection-rule retest | Same technique as simulated behaviour | Snort + SIEM | Pending | Confirm alert, timestamp and evidence |

Replace Pending with Yes / No / Telemetry only / Not visible. Add exact alert references and evidence filenames. A rule existing alone does not prove coverage.
