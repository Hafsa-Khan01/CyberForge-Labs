# Web Security Tool Comparison

| Tool | Main purpose | Manual / automated use | Cost / edition notes |
|---|---|---|---|
| Burp Suite | Intercept and inspect HTTP(S), modify requests, test application behaviour | Strong manual workflow; scanner automation depends on edition | Community is free; Professional and Enterprise are paid |
| OWASP ZAP | Web application proxy, passive scanning, spidering and active scanning | Manual exploration plus automated spider/scanner | Free and open source |
| Nmap | Host discovery and port/service enumeration | Command-driven automated scans with manual interpretation | Free and open source |
| Nikto | Web server checks for known files, risky configurations and outdated components | Automated checks; findings require validation | Free and open source |
| sqlmap | Automates SQL injection detection and exploitation tests | Automated; use only on explicitly authorised targets | Free and open source |
| Hydra | Online login auditing against supported protocols | Automated password-guessing tool; high risk of account lockout | Free and open source |

## Choosing the right tool

- Use Nmap to identify reachable lab hosts and exposed services.
- Use Burp or ZAP to inspect requests, responses, cookies and application behaviour.
- Use ZAP spidering to discover reachable application paths; review scope before active scanning.
- Use Nikto for a supplementary web-server configuration check.
- Use sqlmap only after manual suspicion and only within the approved lab scope.
- Use Hydra only where the assignment explicitly permits a controlled login test, with a test account and low request rate.

No tool replaces manual validation. Scanner results can be false positives, duplicates or context-dependent observations.
