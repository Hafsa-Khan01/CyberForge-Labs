# 05 — Directory and Endpoint Discovery

## Wordlists
A wordlist is a curated collection of likely directory or file names. A discovery tool combines each candidate with a base URL and sends a request, then classifies responses using status code, response size, redirects, or other filters.

SecLists is a commonly used collection of security-testing wordlists. Use a small, relevant list against a local lab first. Large lists can create unnecessary traffic and false positives.

## Tool comparison
| Tool | Typical strengths | Considerations |
|---|---|---|
| ffuf | Fast, flexible fuzzing; useful filters and matchers | Configure rate, concurrency, extensions, and output carefully |
| gobuster | Straightforward directory, DNS, and virtual-host enumeration modes | Choose the correct mode and avoid excessive threads |
| dirsearch | Directory and file discovery with extension and status filtering | Tune request rate and exclusions to reduce noise |

## Safe local-lab examples
Run only against a local, intentionally vulnerable lab that you control. Replace the example base URL and wordlist path with the actual local lab values.

```bash
ffuf -u http://127.0.0.1:3000/FUZZ -w /path/to/small-lab-wordlist.txt -rate 5 -mc all -fc 404
```

```bash
gobuster dir -u http://127.0.0.1:3000/ -w /path/to/small-lab-wordlist.txt -t 5
```

```bash
dirsearch -u http://127.0.0.1:3000/ -w /path/to/small-lab-wordlist.txt --threads=5
```

The examples are templates. Confirm the correct local port and wordlist path before running them.

## Why rate limiting matters
- Reduces load on the application and lab host.
- Helps avoid accidental denial of service.
- Makes results easier to interpret.
- Reduces noisy logs and unnecessary requests.
- Respects the assignment's non-disruptive testing requirement.

## Interpreting results
- A 200 response is not automatically a meaningful page; compare response body and size.
- A 301/302 may indicate a redirect or canonical path.
- A 401/403 can show that a route exists but is restricted; do not attempt to bypass access controls outside the authorised lab.
- A 404 may be customised and can produce false positives.
- Compare discovered paths with Burp's site map and manually verify relevant results.

## Evidence record
Document the target (local lab), exact command, wordlist source/name, rate/thread settings, timestamp, response filters, and paths manually verified. Save original terminal screenshots and sanitised output.
