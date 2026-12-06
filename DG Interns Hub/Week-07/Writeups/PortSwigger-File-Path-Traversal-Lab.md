# PortSwigger — File Path Traversal Lab

**Training URL:** https://portswigger.net/web-security/file-path-traversal  
**Status:** Completed by learner; add exact lab title, observed result, and genuine evidence reference.

## Objective
Understand how unsafe file-path handling can allow an application to access files outside an intended directory.

## Workflow
1. Read the lab objective and identify the feature that references a file.
2. Browse the feature through Burp Proxy and identify the relevant parameter.
3. Send the request to Repeater.
4. Follow the Academy lab's guided exercise using only its supplied target and permitted test values.
5. Observe whether the application confines file access to the intended directory.
6. Confirm completion in the Academy interface.

## Record
- Exact lab title and instance:
- Affected endpoint and parameter:
- Input format tested:
- Observed response (do not include sensitive host files):
- Root cause:
- Academy completion confirmation:

## Remediation
Use fixed server-side identifiers rather than user-supplied paths where possible. Canonicalise paths, enforce an allowlist of permitted files, verify the resolved path remains inside the intended directory, and run the application with least privilege.

## Evidence
Add genuine, sanitised Repeater and lab completion screenshots. Do not retrieve or publish real system files.
