# 03 — HTTP Fundamentals for Web Testing

## HTTP methods
- **GET:** Retrieve a resource. It should not change server state.
- **HEAD:** Retrieve response headers without the response body.
- **POST:** Submit data, commonly to create a resource or perform an action.
- **PUT:** Create or replace a resource at a known URI.
- **PATCH:** Apply a partial update.
- **DELETE:** Request removal of a resource.
- **OPTIONS:** Ask which communication options are supported.
- **TRACE:** Diagnostic method that is commonly disabled in production.

A method's security depends on server-side authorisation and implementation, not merely its name. Changing GET to POST or trying another method is not proof of a vulnerability unless access controls are incorrectly enforced.

## Common headers
- `Host`: requested host name.
- `Content-Type`: media type of the request or response body.
- `Accept`: response media types the client can handle.
- `Authorization`: authentication credentials or bearer token; redact before sharing.
- `Origin`: origin that initiated a cross-origin request.
- `Referer`: referring page URL, when sent.
- `Cache-Control`: caching behaviour.
- `Set-Cookie`: instructs the browser to store a cookie.
- `Access-Control-Allow-Origin`: CORS response policy.
- `Content-Security-Policy`: browser-enforced resource and content restrictions.
- `X-Content-Type-Options`: can prevent MIME-type sniffing when set to `nosniff`.

## Cookie security attributes
| Attribute | Security purpose |
|---|---|
| HttpOnly | Prevents JavaScript access through `document.cookie`; it does not stop the browser sending the cookie in HTTP requests. |
| Secure | Restricts cookie transmission to secure HTTPS connections. |
| SameSite | Controls when a cookie is sent in cross-site contexts; commonly helps reduce CSRF exposure. |

## CORS
Cross-Origin Resource Sharing is a browser mechanism that controls whether scripts from one origin can read responses from another origin. Review `Access-Control-Allow-Origin`, `Access-Control-Allow-Credentials`, and the `Origin` request header. A permissive CORS header alone is not automatically exploitable; evaluate the origin policy, credential behaviour, and sensitivity of the response.

## Content types
Examples include `application/json`, `application/x-www-form-urlencoded`, `multipart/form-data`, and `text/html`. A tester should understand how the server parses each format and whether validation and authorisation are consistent across formats.

## Status code and security implication table
| Status Code | Meaning | Security Implication / What to Review |
|---|---|---|
| 200 | OK | Confirm sensitive data is only returned to authorised users. |
| 201 | Created | Check whether creation is properly authorised. |
| 202 | Accepted | Review asynchronous job status and access control. |
| 204 | No Content | Confirm state-changing actions are authorised. |
| 301 | Moved Permanently | Check redirect destination and HTTPS handling. |
| 302 | Found | Review redirect logic and possible open redirects. |
| 304 | Not Modified | Check caching of authenticated or sensitive content. |
| 400 | Bad Request | Ensure errors do not disclose internal details. |
| 401 | Unauthorized | Check authentication handling and response consistency. |
| 403 | Forbidden | Verify restricted resources remain inaccessible. |
| 404 | Not Found | Avoid relying on obscurity; check consistent access control. |
| 405 | Method Not Allowed | Verify unsupported methods are rejected safely. |
| 409 | Conflict | Check business-rule and concurrency handling. |
| 429 | Too Many Requests | Review rate limiting and retry behaviour. |
| 500 | Internal Server Error | Ensure stack traces and secrets are not exposed. |
| 502 | Bad Gateway | Check that upstream errors do not reveal sensitive internals. |

## Testing reminders
Record the request method, path, parameters, relevant headers, response status, and a sanitised response excerpt. Never publish session cookies, bearer tokens, passwords, or personal information.
