# 06 — Burp Intruder Attack Types

Intruder places payload values into marked request positions. Use small, controlled payload sets against local lab applications. Burp Community throttles Intruder, so long-running or high-volume attacks are not appropriate.

| Attack type | How it works | Example use in a local lab |
|---|---|---|
| Sniper | Uses one payload position and tests each payload there, one at a time | Try a short set of harmless input values in one search parameter |
| Battering ram | Inserts the same payload into multiple positions at once | Put the same test marker into two related form fields |
| Pitchfork | Uses multiple payload lists in parallel, pairing items by position | Pair a small list of test usernames with a matching list of lab-only values |
| Cluster bomb | Tries combinations across multiple payload positions | Test a tiny set of combinations for two non-sensitive lab parameters |

## Choosing an attack type
- Use Sniper when one position needs testing.
- Use Battering ram when the same value belongs in several positions.
- Use Pitchfork when payload lists have corresponding pairs.
- Use Cluster bomb only when a small combination space is justified.

## Safe-use controls
- Use only lab accounts and non-sensitive values.
- Keep payload lists small and request rate low.
- Do not brute-force real accounts or attempt credential stuffing.
- Stop if the lab becomes unstable or rate limiting is triggered.
- Record the configured attack type, positions, payload count, and observed result.
- Redact credentials, tokens, and personal data from screenshots.
