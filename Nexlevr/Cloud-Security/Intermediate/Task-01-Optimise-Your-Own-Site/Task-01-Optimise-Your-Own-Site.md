# Task 01 — Optimise Your Own Site

**Program:** NEXLEVR — Cloud Security Internship  
**Track:** Intermediate  
**Prepared by:** Hafsa Khan  
**Website:** https://hafsa-khan01.github.io/my-portfolio/  
**Source repository:** https://github.com/Hafsa-Khan01/my-portfolio  
**Test profile:** Lighthouse 13.5 · Mobile · Moto G Power emulation · Slow 4G · Initial page load

## Objective

Improve the loading experience of a self-built website, review Lighthouse diagnostics, apply practical optimisations, and compare a consistent before-and-after audit.

## Baseline measurement

The clean baseline captured on 21 November 2026 at 8:17 PM reported:

| Audit | Baseline |
|---|---:|
| Performance | 37 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 100 |
| First Contentful Paint | 3.7 s |
| Largest Contentful Paint | 6.8 s |
| Total Blocking Time | 1,110 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 14.1 s |

The baseline diagnostics identified expensive style/layout work, third-party Google Tag Manager execution, an additional Google font request, forced reflow, and opportunities to reduce off-screen rendering work.

## Changes applied to the portfolio

The following changes are present in the portfolio's main branch:

1. **Analytics loading:** Google Tag Manager is loaded after the page load event using an idle callback, with a timeout fallback, rather than being inserted during initial document parsing.
2. **Font payload:** Removed the unused Share Tech Mono family from the primary Google Fonts request and changed the monospace token to a system font stack.
3. **Layout work:** Removed the ResizeObserver-based scanline height measurement. The scanline uses viewport-based animation and does not need page-size measurement.
4. **Off-screen sections:** Applied content-visibility: auto and an intrinsic-size hint to non-hero sections.
5. **Visual effects:** Reduced blur intensity on the header and selected glass-style components.
6. **Motion accessibility:** Added a site-wide reduced-motion treatment for users whose operating system requests reduced motion.

The changes were delivered in two merged pull requests:

- [PR #5 — Lighthouse optimisation](https://github.com/Hafsa-Khan01/my-portfolio/pull/5)
- [PR #6 — Rendering pass](https://github.com/Hafsa-Khan01/my-portfolio/pull/6)

## Follow-up audit attempts — 30 November 2026

Two later audit attempts did not produce a valid after-score:

- One run reported Performance 28, FCP 3.7 s, LCP 9.1 s, TBT 4,460 ms, CLS 0 and Speed Index 39.6 s. Lighthouse explicitly warned that Chrome extensions affected the run. The trace showed VeePN extension activity and approximately 3.16 seconds of Google Tag Manager CPU time.
- A subsequent run ended with NO_FCP (The page did not paint any content). All metrics and audit checks returned errors, so it cannot be used as a performance result.

These attempts are retained as diagnostic observations only. They are not treated as valid after measurements.

## Current assessment

The source-level optimisation changes are deployed on the public website. A valid, extension-free after-audit using the same mobile profile and throttling as the baseline is still required before claiming a verified score improvement.

The following areas remain worth reviewing after a clean run:

- Third-party analytics CPU time.
- Main-thread style and layout work.
- External background image delivery.
- Long tasks attributable to first-party page rendering.

## Reproducible validation procedure

1. Open a fresh Chrome Incognito window with extensions disabled.
2. Open the website and allow it to finish loading.
3. Keep the browser window in the foreground throughout the audit.
4. Open DevTools → Lighthouse.
5. Select Mobile and Performance, then run the initial page-load audit.
6. Save the complete report and record Performance, FCP, LCP, TBT, CLS and Speed Index.
7. Compare the result against the baseline table above. Use the same Lighthouse version, device emulation and throttling where possible.

## Evidence

Add the genuine Lighthouse screenshots to this folder after obtaining a successful clean after-audit. Do not use the extension-affected or NO_FCP reports as proof of an improved score.

---

**Prepared by Hafsa Khan**  
NEXLEVR Cloud Security Internship · Intermediate Track