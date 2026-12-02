# 07 — Broken Access Control, IDOR, and Detection

## Concepts
**Broken access control** occurs when an application does not correctly enforce what an authenticated or unauthenticated user is allowed to do.

**Insecure Direct Object Reference (IDOR)** is one form of broken access control. It occurs when an application uses a user-controllable reference (such as a record ID) and fails to verify that the current user is authorised to access that object.

## Controlled lab test approach
Use two test accounts and data created in a local lab. Never use real users' records.

1. Sign in as test user A and access an object owned by A.
2. Record the request and identify the object reference (for example, a numeric or UUID path parameter).
3. Sign in as test user B in a separate browser session and access B's own object.
4. In Repeater, change only the object reference in B's request to the known test object belonging to A.
5. Compare the status, response body, and returned object ownership.
6. A finding is supported only if user B can access or modify A's object without authorisation.
7. Repeat safely for relevant roles and HTTP methods only where the lab explicitly supports the action.
8. Confirm that the server denies unauthorised access and does not expose object data.

## Roles and HTTP methods
- Test role boundaries using dedicated lab accounts (for example, normal user and administrator).
- Check read and write operations separately.
- Changing GET to POST, PUT, PATCH, or DELETE is a test hypothesis, not proof.
- Verify server-side authorisation for each object and action.
- Do not attempt privilege escalation against real accounts or public systems without explicit written permission.

## Mapping to MITRE ATT&CK T1078 — Valid Accounts
T1078 describes adversary use of valid accounts. It is relevant to detection context when an attacker uses a legitimate account to access resources beyond the account's intended permissions. An IDOR is an application authorisation flaw, not itself proof that valid credentials were compromised. The concepts can overlap when a valid low-privilege account is used to access another user's data.

## Detection opportunities
Useful telemetry may include:
- Authenticated user or subject identifier.
- Requested object identifier and owning user/tenant.
- HTTP method, route, response status, and response size.
- Repeated sequential object-ID access.
- Access-denied events followed by successful access to unrelated objects.
- Unusual volume of object requests or cross-tenant access patterns.

Avoid logging passwords, session tokens, or full sensitive request bodies.

## Example SIEM detection logic (pseudocode)
```text
GROUP web_access_events BY user_id, client_ip, time_window(5m)
WHERE distinct_object_owner_count > 1
  AND successful_responses_to_non_owned_objects > 0
TRIGGER alert "Possible cross-account object access"
```

This is illustrative pseudocode, not a ready-to-run query. Adapt field names and thresholds to the actual web-server and application audit logs, and validate against legitimate shared-access workflows.

## Evidence required
Capture the two test accounts' ownership context, sanitised Repeater request/response, and the application's actual authorisation outcome. Do not include real personal data or live session tokens.
