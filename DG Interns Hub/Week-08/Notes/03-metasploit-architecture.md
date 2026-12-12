# 3. Metasploit Architecture

| Module | Purpose | Lab context |
|---|---|---|
| Exploit | Triggers a specific vulnerability or unsafe condition | Validate an approved weakness on a disposable target |
| Auxiliary | Supporting scans, enumeration or protocol interaction | Gather information without necessarily creating a session |
| Payload | Defines behaviour after an exploit succeeds | Use only a benign, minimal payload allowed by the plan |
| Post | Follow-up actions after a session exists | Collect limited proof and configuration context |

Module names and availability depend on the installed Framework version. A module existing does not prove a target is vulnerable or authorise its use.

## msfconsole workflow (high-level)
1. Confirm the target is the isolated lab VM and within written scope.
2. Search the local module database and read module information/references.
3. Review required settings, compatibility and possible side effects.
4. Configure only values required by the approved test plan.
5. Run validation during the agreed window.
6. Record whether a session was created and its type.
7. Collect minimal proof such as user identity and hostname; avoid unrelated actions.
8. Close the session, restore the snapshot and verify baseline state.

## Meterpreter
Meterpreter is an advanced Metasploit session environment. It offers structured post-exploitation capabilities, including system-information gathering and controlled interaction. These capabilities are powerful; use only in a disposable, explicitly authorised lab and stay within the approved proof.

## Shell vs Meterpreter
- Shell: target command interpreter, limited by account and operating system.
- Meterpreter: structured Metasploit session with additional built-in functionality.
- Neither alone establishes full business impact; assess permissions and asset context.

Record module ID, Framework version, lab asset label, approved options (redact secrets), session type, timestamp, minimal proof, limitations and restoration. Never publish credentials or tokens.
