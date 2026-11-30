# 01 — Intercepting Proxy and HTTPS Inspection

## How an intercepting proxy works
An intercepting proxy sits between the browser and the web application. The browser sends its HTTP request to the proxy; the proxy can display, pause, and allow an authorised tester to inspect or modify the request before forwarding it. The response returns through the proxy, where it can also be inspected.

A proxy is useful for understanding application behaviour, reviewing parameters, reproducing requests, and testing how the server handles controlled changes.

## Burp browser proxy configuration
1. Start Burp Suite Community and open **Proxy → Proxy settings**.
2. Confirm that a local proxy listener is active on **127.0.0.1:8080**.
3. Configure a dedicated browser profile or proxy extension to use:
   - Proxy host: `127.0.0.1`
   - Proxy port: `8080`
   - HTTP and HTTPS: use the same listener.
4. Visit a permitted HTTP test page and check **Proxy → HTTP history**.
5. Use a dedicated browser profile so normal browsing is not unintentionally routed through the testing proxy.
6. When testing is complete, disable the browser proxy or close the dedicated profile.

## HTTPS interception and the Burp CA certificate
HTTPS encrypts traffic between the browser and server. For inspection, Burp creates a separate TLS connection with the browser and another with the destination server. The browser must trust Burp's local Certificate Authority (CA), otherwise it will show a certificate warning.

To configure a lab browser:
1. With the browser routed through Burp, open `http://burp` and use the CA certificate download link presented by Burp.
2. Import the certificate into the dedicated browser's certificate-authority trust store, following the browser's certificate settings.
3. Trust it only in the isolated testing profile and only for authorised testing.
4. Revisit the lab HTTPS site and confirm that the browser no longer reports an untrusted Burp-generated certificate.
5. Remove the CA trust when the lab profile is no longer needed.

**Security note:** Never install a testing CA certificate into a general-purpose or shared browser profile. Do not intercept traffic belonging to other people or applications.

## Verification checklist
- [ ] Burp listener is active on 127.0.0.1:8080.
- [ ] Dedicated browser is configured to use the proxy.
- [ ] A permitted lab request appears in HTTP history.
- [ ] HTTPS inspection works in the isolated profile after CA installation.
- [ ] Proxy is disabled after testing.

## Evidence to capture
Capture the Burp Proxy listener settings, browser proxy configuration, certificate installation state (without exposing private data), Proxy interception, and HTTP history. Add genuine screenshots to `Findings/Burp-Screenshots/`.
