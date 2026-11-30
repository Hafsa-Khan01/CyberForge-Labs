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

## After measurement — 30 November 2026, 11:37 PM (GMT+5)

A successful Lighthouse run on the live portfolio reported the following:

| Audit | Baseline | After |
|---|---:|---:|
| Performance | 37 | **94** |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 96 |
| SEO | 100 | 100 |
| First Contentful Paint | 3.7 s | **2.5 s** |
| Largest Contentful Paint | 6.8 s | **2.6 s** |
| Total Blocking Time | 1,110 ms | **30 ms** |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 14.1 s | **2.5 s** |

**Performance increased by 57 points** compared with the recorded baseline. FCP decreased by 1.2 s, LCP by 4.2 s, TBT by 1,080 ms, and Speed Index by 11.6 s. CLS remained at zero.

Test profile: Lighthouse 13.5.0, Chromium 158.0.0.0, Moto G Power emulation, Mobile, Slow 4G throttling, single-page session, initial page load.

### Remaining diagnostics

The after-audit still reported 3.3 s of main-thread work, one back/forward cache failure reason, and eight long main-thread tasks. These are follow-up opportunities and do not negate the measured score. Best Practices remained at 96; Lighthouse reported browser console errors and additional security-header / isolation checks to review. Accessibility remained 100, with ten manual checks listed by Lighthouse.

Earlier attempts on 30 November were not used as the after measurement: one was affected by a Chrome extension warning, and another ended with NO_FCP. The successful 11:37 PM report is the after result recorded above.

## Evidence

The Lighthouse result was supplied as the captured report text. Save the full Lighthouse report or genuine screenshots alongside this document when available; no screenshot file is represented as attached evidence in this commit.

## Reproducible validation procedure

1. Open the live portfolio in Chrome.
2. Open DevTools → Lighthouse.
3. Select Mobile and Performance, then run the initial page-load audit.
4. Keep the browser foregrounded and avoid extensions that interfere with the run.
5. Record Performance, FCP, LCP, TBT, CLS and Speed Index.
6. Compare against the baseline table above using the same Lighthouse version, device emulation and throttling where possible.

---

**Prepared by Hafsa Khan**  
NEXLEVR Cloud Security Internship · Intermediate Track