# Authentication, Session Security and SOC Detection

## Common weaknesses

- Weak or reused passwords and lack of rate limiting.
- User enumeration through different login errors or response timing.
- Missing MFA for sensitive accounts.
- Session identifiers that do not rotate after login or privilege changes.
- Session tokens exposed in URLs, logs or insecure storage.
- Missing idle and absolute session timeouts.
- Cookies missing Secure, HttpOnly or appropriate SameSite attributes.
- Insecure password reset and account recovery flows.
- Broken logout or token revocation.

## Defensive controls

Use MFA, breached-password screening, rate limits and progressive throttling; return generic authentication errors; store passwords with a modern password-hashing algorithm; rotate session IDs after authentication and privilege changes; use HTTPS; set Secure, HttpOnly and appropriate SameSite cookie attributes; enforce idle and absolute timeouts; revoke sessions on logout and credential reset.

## SOC monitoring ideas

| Signal | What to correlate | Triage considerations |
|---|---|---|
| Repeated failed logins | Account, source IP, device, time window | Shared NAT, typo bursts and legitimate lockouts can create noise |
| Password spraying | Many accounts with few failures each from related sources | Compare against normal authentication baseline |
| Unusual successful login | New device/location, impossible travel indicators, unusual time | Validate VPN, travel and device context |
| MFA fatigue / repeated prompts | MFA request volume and approval/denial pattern | Contact user through a trusted channel |
| Session anomaly | Token reuse, new IP/device, privilege change | Check application and identity-provider logs |
| Account recovery abuse | Password reset, email/phone change, subsequent login | Preserve event sequence and verify user activity |

An alert is not proof of compromise. Validate identity, source context, event sequence and business activity before escalating.
