# Command Injection, File Inclusion and Upload Risks

## OS command injection

Command injection occurs when untrusted input is incorporated into an operating-system command and interpreted by a shell or command processor. Impact depends on the service account's privileges and the commands reachable by the application.

**Safer design:** avoid shell invocation where possible; use language-native APIs. If a process must be launched, pass a fixed executable and separate argument array, validate each argument against an allowlist, run with least privilege, and avoid constructing shell command strings.

## Local and remote file inclusion

| Issue | Description | Risk reduction |
|---|---|---|
| LFI | User-controlled path causes the application to include or read an unintended local file | Map user choices to fixed server-side identifiers; canonicalise paths; enforce a strict base directory |
| RFI | Application includes content from a remote location controlled by input | Disable remote inclusion features; never accept arbitrary URLs as include targets; allowlist trusted sources |

Path traversal can be a related weakness but is not identical to file inclusion. Confirm the exact behaviour before naming a finding.

## Unrestricted file upload

An upload feature becomes dangerous when it trusts file extensions or client-supplied content types without validating content and storage behaviour.

Controls:
- Allowlist required extensions and verify actual file content.
- Generate server-side filenames; do not trust user paths.
- Store uploads outside the web root or on a separate service.
- Prevent execution in upload directories.
- Enforce size limits and malware scanning where appropriate.
- Apply authorisation and CSRF protections to upload actions.
- Serve files with safe content types and download headers.

Only assess these weaknesses in the local training application and document the exact observed behaviour.
