# DG Interns Hub — Week 07
## Burp Suite Web Application Testing

**Prepared By:** Hafsa Khan  
**Focus:** Burp Suite Community, web application mapping, access-control testing, evidence handling, and VAPT reporting.

## Objectives
- Understand intercepting proxies and HTTPS inspection.
- Learn Burp Suite Community modules and their limitations.
- Map authorised web applications and review HTTP behaviour.
- Practise controlled access-control and IDOR testing.
- Document verified observations in a professional VAPT format.

## Repository Structure
- [Notes](Notes/) — eight separate theory question-and-answer documents.
- [Writeups](Writeups/) — individual PortSwigger and TryHackMe lab writeups.
- [Findings](Findings/) — verified test observations and evidence.
- [Burp Screenshots](Findings/Burp-Screenshots/) — original Proxy, Repeater, Intruder, site-map and discovery screenshots.
- [VAPT Report](VAPT-Report/) — report source and presentation source.
- [Cheat Sheet](Cheat-Sheet/) — HTTP headers and status-code reference.
- [Weekly Report](Weekly-Report.md) — weekly learning summary.
- [Weekly Presentation](Weekly-Presentation.md) — weekly presentation outline.

## Work Rules
- Use Burp Suite Community and other free tools only.
- Test local Host-only lab targets or explicitly authorised targets.
- Keep TestPHP activity light and non-disruptive.
- Do not expose deliberately vulnerable virtual machines to the internet.
- Do not publish credentials, session tokens, personal data, or sensitive request bodies.
- Record only results that were actually observed and independently verified.
- Do not assign a CVSS score or claim a vulnerability without sufficient evidence.

## Practical Targets
- OWASP Juice Shop — local lab deployment.
- DVWA — local Host-only lab deployment.
- TestPHP — limited, non-disruptive testing within the assignment scope.
- PortSwigger Web Security Academy — free training labs.
- TryHackMe Burp Suite: Repeater — confirm room access/free availability before starting.

## Evidence and Reporting
Screenshots and test outputs must be captured during the actual exercises and added to the relevant folders. The findings register and report are working templates until real evidence is collected. No scan results, vulnerabilities, or screenshots are fabricated.

## Submission
The internship instructions specify submission through the shared Google Drive folder or folder link. Check the final submission form when it is released. The stated deadline is **6 December 2026, 11:59 PM**.


## Detailed learning and report files
- [Intercepting proxy and HTTPS](Notes/01-Intercepting-Proxy.md)
- [Burp modules and Community limits](Notes/02-Burp-Modules.md)
- [HTTP fundamentals and status codes](Notes/03-HTTP-Fundamentals.md)
- [Reconnaissance and mapping](Notes/04-Recon-and-Mapping.md)
- [Directory and endpoint discovery](Notes/05-Directory-Discovery.md)
- [Intruder attack types](Notes/06-Intruder-Attack-Types.md)
- [IDOR and access control](Notes/07-IDOR-and-Access-Control.md)
- [Professional finding template](Notes/08-Professional-Finding-Template.md)
- [Findings register](Findings/Findings-Register.md)
- [VAPT report source](VAPT-Report/Week-07-VAPT-Report-Source.md)
- [Presentation slide content](VAPT-Report/Week-07-Presentation-Slides.md)
- [HTTP security cheat sheet](Cheat-Sheet/HTTP-Security-Cheat-Sheet.md)
- [Weekly report](Weekly-Report.md)
- [Weekly presentation outline](Weekly-Presentation.md)

## Individual lab writeups
- [Burp Suite Getting Started](Writeups/PortSwigger-Getting-Started-with-Burp.md)
- [Access Control Lab 01](Writeups/PortSwigger-Access-Control-Lab-01.md)
- [Access Control Lab 02](Writeups/PortSwigger-Access-Control-Lab-02.md)
- [Authentication Lab 01](Writeups/PortSwigger-Authentication-Lab-01.md)
- [Authentication Lab 02](Writeups/PortSwigger-Authentication-Lab-02.md)
- [File Path Traversal Lab](Writeups/PortSwigger-File-Path-Traversal-Lab.md)
- [TryHackMe Burp Suite: Repeater](Writeups/TryHackMe-Burp-Suite-Repeater.md)

**Accuracy note:** These lab writeups are structured guides, not claims of completion. Fill in the observed results and evidence after completing each lab. The report and slide files are source content; export the final PDF/PPTX after inserting verified practical evidence.
