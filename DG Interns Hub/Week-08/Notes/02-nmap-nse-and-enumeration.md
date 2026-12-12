# 2. Nmap NSE and Service/Version Enumeration

Nmap's Scripting Engine (NSE) adds scripts for discovery, protocol checks and selected vulnerability checks. Script categories and impact vary; read script documentation and use only scripts allowed by the rules of engagement.

## Turning output into suspected vulnerabilities
1. Record each open port and transport protocol.
2. Note service, product and detected version.
3. Mark whether the version is exact, partial, inferred or hidden.
4. Research vendor advisories and CVEs for the exact build/configuration.
5. Check whether the affected feature is enabled and reachable.
6. Compare safe NSE output with scanner results.
7. Label each item suspected, corroborated or validated.
8. Record evidence, confidence, impact, remediation and limitations.

## Example: Metasploitable 2 FTP
A common Metasploitable 2 image may expose an FTP banner identifying vsftpd 2.3.4. CVE-2011-2523 is associated with a trojanised vsftpd 2.3.4 distribution. A banner alone does not prove the target contains that build.

| Field | Example |
|---|---|
| Port/service | 21/tcp — FTP (confirm from actual scan) |
| Detected version | vsftpd 2.3.4 (record observed banner) |
| Suspected CVE | CVE-2011-2523, only if provenance/build supports it |
| Metasploit module | exploit/unix/ftp/vsftpd_234_backdoor is a known module; verify local availability |
| Confidence | Suspected until corroborated; validated only with authorised evidence |
| Evidence | Nmap output, banner, advisory reference and validation record |

## Actual scan record
| Port/protocol | Service | Observed version | Suspected CVE(s) | Module exists? | Confidence/evidence |
|---|---|---|---|---|---|
| Fill from scan | | | | Verify locally | |

Do not map CVEs from port numbers alone. Backported patches and inaccurate banners can mislead. NSE checks can produce false positives and some may be intrusive.

**Key takeaway:** Nmap provides exposure data and clues; CVE mapping requires independent verification.
