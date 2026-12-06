# PortSwigger — Getting Started with Burp Suite

**Training URL:** https://portswigger.net/web-security/getting-started-with-burp-suite  
**Status:** Completed by learner; add exact observations and genuine evidence references before final submission.

## Objective
Become familiar with Burp Suite, its browser workflow, Proxy, HTTP history, and Target site map.

## Lab procedure
1. Install Burp Suite Community from PortSwigger's official download page.
2. Launch Burp and use its built-in browser or configure a dedicated browser profile.
3. Confirm the proxy listener at 127.0.0.1:8080.
4. Visit the training application and inspect a request in Proxy.
5. Forward the request and review it in HTTP history.
6. Open Target and inspect the site map.
7. Select a request and send it to Repeater; observe the request/response workflow.

## Record your actual observations
- Installation/version:
- Browser setup:
- Request method and path observed:
- Response status:
- What appeared in the site map:
- One thing learned:

## Evidence
Add genuine screenshots to `../Findings/Burp-Screenshots/`. Redact cookies, tokens, credentials, and personal data.

## Key learning
An intercepting proxy makes client-server communication visible for authorised testing. A site map is built from observed or discovered application resources; it does not prove that every route is accessible or vulnerable.
