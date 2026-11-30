# 04 — Reconnaissance and Application Mapping

## Passive and active reconnaissance
- **Passive reconnaissance:** Review information already exposed by the application or public sources without sending intrusive probes. Examples include browsing public pages, reviewing robots.txt and sitemap.xml, and inspecting JavaScript delivered to the browser.
- **Active reconnaissance:** Send requests to the authorised target to discover behaviour, paths, parameters, and responses. Examples include controlled browsing, checking known paths, and submitting test values.

## Useful mapping sources
- **robots.txt:** May list paths crawlers are asked to avoid. It is not an access-control mechanism and listed paths are not automatically vulnerabilities.
- **sitemap.xml:** Can reveal public URLs intended for indexing.
- **JavaScript files:** May reference API routes, feature flags, parameter names, or client-side validation logic. Do not assume a discovered route is accessible or vulnerable.
- **HTML forms and hidden fields:** Review form actions, methods, input names, hidden values, and client-side constraints. Hidden fields are still user-controlled input and must be validated server-side.
- **Parameters:** Record query-string, path, form, JSON, and header values that influence application behaviour.
- **Cookies:** Record cookie names and security attributes, but redact values.
- **Response headers:** Note server behaviour and security-related headers without over-interpreting product banners.

## Burp mapping workflow
1. Define the authorised scope in Target.
2. Browse the application normally using the dedicated proxy-enabled browser.
3. Review Target site map and Proxy HTTP history.
4. Group observed routes by function (authentication, profile, search, upload, API).
5. Record methods, parameters, status codes, content types, cookies, and relevant response headers.
6. Mark untested routes as discovered only, not as confirmed vulnerabilities.

## Minimum mapping record
| Field | Example format |
|---|---|
| Target | Local Juice Shop instance / authorised TestPHP scope |
| Endpoint | `/path` |
| Method | GET / POST / etc. |
| Parameters | Names only; redact sensitive values |
| Status | Observed HTTP status |
| Cookies | Cookie names and attributes; values redacted |
| Response headers | Relevant header names and safe values |
| Technology | Only indicators supported by observed evidence |
| Notes | What was observed and what remains unverified |

Do not perform broad crawling or aggressive probing against public targets. Keep active testing within the stated scope and rate limits.
