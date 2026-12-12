# 6. Password Attacks: Online vs Offline and Defenses

## Online attacks
An online password attack sends authentication attempts to a live service. Hydra can automate login testing, but may lock accounts or disrupt services. Use only against a deliberately configured lab account and explicitly authorised target. Defences focus on controlling attempts and detecting abuse.

## Offline attacks
An offline attack tests password guesses against hashes obtained from a system or dataset. Hashcat and John the Ripper can perform local guessing. Online lockout does not stop offline guessing, so secure password storage and preventing hash disclosure are essential.

| Attack type | Tool example | Main defense |
|---|---|---|
| Online password guessing | Hydra (authorised lab only) | Rate limiting, progressive delays, lockout, MFA, monitoring |
| Password spraying | Controlled simulation tooling | MFA, identity analytics, throttling and alerting |
| Offline hash guessing | Hashcat | Unique salts, slow password hashing, protect hash databases |
| Offline dictionary/rule testing | John the Ripper | Long unique passwords, breached-password screening, strong hashing |
| Credential reuse | Controlled audit process | Password managers, unique passwords, MFA and risk-based controls |

## Strong password hashing
Never store plaintext passwords or reversible password encryption. Use password-hashing functions designed to resist guessing, such as Argon2id, scrypt, bcrypt or appropriately configured PBKDF2. Use a unique random salt per password and tune cost parameters to current guidance. Plain SHA-256 alone is not suitable for password storage.

## Lockout and MFA
Lockout/throttling reduce online guessing, but overly strict lockouts can be abused for denial of service. Use progressive delays, risk-based controls and monitored recovery. MFA reduces the value of a stolen password; phishing-resistant methods provide stronger protection than one-time codes alone.

Monitor repeated failures, unusual sources and successful logins after failure bursts.

**Key takeaway:** Online attacks target the authentication service; offline attacks target stored password verifiers. Defences must address both.
