# Cross-Site Scripting and CSRF

## Cross-site scripting (XSS)

XSS occurs when untrusted content is interpreted as executable script in another user's browser.

| Type | Where the payload is stored or processed | Typical example |
|---|---|---|
| Reflected | Input is immediately included in a response | Search term reflected into an HTML page without safe encoding |
| Stored | Input is saved and later rendered to users | Comment or profile field rendered as executable markup |
| DOM-based | Client-side JavaScript reads an unsafe source and writes it to a dangerous sink | URL fragment copied into an HTML-writing sink |

### Impact
Depending on context, XSS may enable actions in a victim's authenticated browser, data access available to that user, UI manipulation or credential/session compromise. HttpOnly cookies reduce direct cookie reading but do not prevent all actions performed through XSS.

### Prevention
- Context-aware output encoding.
- Prefer safe DOM APIs such as textContent over HTML-parsing sinks.
- Sanitize HTML only when rich HTML is a required feature, using a maintained sanitizer.
- Apply a restrictive Content Security Policy as defence in depth.
- Use secure development practices and test every rendering context.

## Cross-site request forgery (CSRF)

CSRF tricks a browser that is already authenticated to send an unwanted state-changing request to an application.

| Control | Purpose |
|---|---|
| Anti-CSRF tokens | Bind a request to a token the attacker cannot normally read |
| SameSite cookies | Restrict when cookies are sent in cross-site contexts |
| Origin / Referer validation | Check the request's initiating origin where appropriate |
| Re-authentication for sensitive actions | Add assurance for high-impact changes |
| Avoid state changes on GET | Prevent simple cross-site navigation from changing state |

XSS and CSRF are different. XSS executes script in the application's origin; CSRF abuses the browser's authenticated request behaviour.
