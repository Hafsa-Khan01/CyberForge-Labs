# 5. Linux Privilege-Escalation Concepts (Conceptual)

Privilege escalation means moving from a lower-privileged account to a more powerful account or capability. This section is conceptual; no exploitation procedure is required.

## SUID
- Set User ID (SUID) causes an executable to run with its file owner's effective user ID, subject to OS rules.
- Some system utilities legitimately require SUID.
- Risk arises when privileged SUID programs have unsafe behaviour, excessive functionality or insecure dependencies.
- Defenders should inventory SUID files, verify package integrity, remove unnecessary SUID bits and patch software.

## Sudo misconfiguration
- sudo permits approved users to run specified commands with another user's privileges.
- Broad rules, unrestricted commands, unsafe environment handling or modifiable scripts can weaken privilege boundaries.
- Apply least privilege, explicit command allow-lists, policy reviews and privileged-activity logging.

## Cron jobs
- Cron runs scheduled commands under a configured account.
- Risk exists when a privileged task executes a script or dependency that an untrusted user can modify.
- Restrict write permissions, use trusted absolute paths, protect dependencies and review task ownership.

| Area | Review question | Improvement |
|---|---|---|
| SUID | Is each SUID binary necessary and trusted? | Remove unnecessary bits; patch and monitor |
| Sudo | Are permissions narrowly scoped? | Least privilege; periodic policy review |
| Cron | Can untrusted users alter privileged tasks/dependencies? | Root-owned scripts and restrictive permissions |
| Logging | Are privilege changes recorded? | Centralise logs and alert on unusual use |

**Key takeaway:** Excessive permissions and unsafe trust boundaries create risk. Configuration review, least privilege and monitoring reduce it.
