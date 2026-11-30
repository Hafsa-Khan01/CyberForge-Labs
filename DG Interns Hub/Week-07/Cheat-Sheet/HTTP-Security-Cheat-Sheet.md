# HTTP Header or Status Code — Security Meaning — What to Test

| HTTP Header or Status Code | Security Meaning | What to Test |
|---|---|---|
| Strict-Transport-Security | Requests browsers to use HTTPS | Confirm HTTPS deployment and appropriate max-age/includeSubDomains policy |
| Content-Security-Policy | Restricts permitted content sources | Review script sources, unsafe-inline, unsafe-eval, and report policy |
| X-Content-Type-Options | Helps prevent MIME sniffing | Check for `nosniff` |
| Referrer-Policy | Controls referrer information | Check whether sensitive URL data can leak to other origins |
| Permissions-Policy | Restricts browser features | Review unnecessary camera, microphone, and geolocation access |
| Access-Control-Allow-Origin | CORS origin allowlist | Check wildcard or reflected origins against sensitive endpoints |
| Access-Control-Allow-Credentials | Allows credentialed CORS requests | Confirm it is not paired with an unsafe origin policy |
| Cache-Control | Controls caching | Check private/no-store handling for sensitive authenticated responses |
| Set-Cookie: HttpOnly | Blocks script access to cookie value | Check session cookies have HttpOnly where appropriate |
| Set-Cookie: Secure | Sends cookie only over HTTPS | Check session cookies have Secure |
| Set-Cookie: SameSite | Controls cross-site cookie sending | Review Lax/Strict/None choice and CSRF protections |
| 200 OK | Successful response | Verify returned data belongs to the authenticated user |
| 201 Created | Resource created | Test authorisation for create operations |
| 302 Found | Temporary redirect | Check for unsafe redirect destinations |
| 401 Unauthorized | Authentication required/failed | Check authentication handling and information leakage |
| 403 Forbidden | Access denied | Verify restricted objects/actions remain denied |
| 404 Not Found | Resource not found | Check consistent access control and avoid relying on obscurity |
| 405 Method Not Allowed | HTTP method not supported | Verify unsafe methods are rejected |
| 429 Too Many Requests | Rate limit reached | Check limits and safe retry behaviour |
| 500 Internal Server Error | Server-side failure | Ensure stack traces, secrets, and internal paths are not disclosed |
