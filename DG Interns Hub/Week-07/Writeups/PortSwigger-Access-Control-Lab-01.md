# PortSwigger — Access Control Lab 01

**Training URL:** https://portswigger.net/web-security/access-control  
**Status:** Completed by learner; add exact lab title, observed result, and genuine evidence reference.

## Objective
Understand how access-control decisions should be enforced by the server, not trusted to client-side interface restrictions.

## Workflow
1. Open the assigned Access Control lab and read its exact objective.
2. Identify the lab's test accounts and permitted roles.
3. Browse normally through Burp and identify the relevant request.
4. Send the request to Repeater.
5. Change only the account context or object reference specified by the lab exercise.
6. Compare the server response with the expected access policy.
7. Complete the lab only when the Academy confirms success.

## Findings to record
- Exact lab title:
- Lab instance:
- Role/account used (alias only):
- Request method and endpoint:
- Access-control rule being tested:
- Observed response:
- Academy completion confirmation:

## Root cause and remediation
Explain the specific authorisation weakness demonstrated by this lab. General controls include server-side object-level authorisation, deny-by-default policies, role checks on every sensitive action, and automated tests for cross-user access.

## Evidence
Add a screenshot of the lab completion and sanitised Repeater evidence. Never include session cookies or credentials.
