# Task 01 — Optimise Your Own Site

**Program:** NEXLEVR — Cloud Security Internship  
**Track:** Intermediate  
**Prepared by:** Hafsa Khan  
**Website:** https://hafsa-khan01.github.io/my-portfolio/  
**Source repository:** https://github.com/Hafsa-Khan01/my-portfolio  
**Implementation file:** `index.html`

## Objective

Run Lighthouse against a website I built, identify performance bottlenecks, apply practical front-end changes, and compare the measured results. This report includes code excerpts from the current portfolio source so the implementation can be reviewed and reproduced.

## Before optimisation

The recorded baseline on 21 November 2026 at 8:17 PM (GMT+5) used Lighthouse mobile emulation.

| Metric | Before |
|---|---:|
| Performance | 37 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 100 |
| First Contentful Paint (FCP) | 3.7 s |
| Largest Contentful Paint (LCP) | 6.8 s |
| Total Blocking Time (TBT) | 1,110 ms |
| Cumulative Layout Shift (CLS) | 0 |
| Speed Index | 14.1 s |

The baseline review highlighted main-thread work, third-party analytics execution, an unnecessary font-family request, layout measurement work, off-screen rendering, and expensive visual effects.

## Optimisations applied

The following changes are reflected in the current `index.html` on the portfolio's main branch:

1. Deferred Google Analytics script loading until after the page load event, using `requestIdleCallback` with a timeout fallback.
2. Removed the unused Share Tech Mono family from the primary Google Fonts request and used a system monospace stack for the `--mono` token.
3. Removed the ResizeObserver-based scanline height measurement; the scan beam now uses a viewport-based CSS transform animation.
4. Added `content-visibility: auto` and `contain-intrinsic-size` to non-hero sections to defer off-screen rendering work.
5. Reduced backdrop blur values on the sticky header and glass-style components.
6. Added a `prefers-reduced-motion` media query and avoided setting up reveal animations when reduced motion is requested.

These are the changes documented in the source and deployment history. They are not represented as ten separate fixes.

## Code excerpts from the implementation

### 1. Defer analytics until after the initial page load

**Current implementation:**

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-ZWGW9BW821');

  const loadAnalytics = () => {
    if (window.__analyticsLoaded) return;
    window.__analyticsLoaded = true;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-ZWGW9BW821';
    document.head.appendChild(script);
  };

  window.addEventListener('load', () => {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(loadAnalytics, { timeout: 4000 });
    } else {
      setTimeout(loadAnalytics, 1500);
    }
  }, { once: true });
</script>
```

This moves the external analytics download away from the initial HTML parsing path. The idle callback has a timeout, and browsers without that API use a delayed fallback.

### 2. Use a system monospace fallback and reduce font requests

**Current font request and CSS token:**

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style"
  href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800&family=Rajdhani:wght@300;400;500;600;700&family=Exo+2:wght@200;300;400;600;700&display=swap"
  onload="this.onload=null;this.rel='stylesheet'">
```

```css
:root {
  --mono: ui-monospace, SFMono-Regular, Consolas, monospace;
}
```

The primary font request no longer includes the unused Share Tech Mono family. Monospace labels can use fonts already available on the user's system.

### 3. Defer rendering of sections outside the initial viewport

**Current CSS:**

```css
section:not(.hero) {
  content-visibility: auto;
  contain-intrinsic-size: auto 760px;
}
```

This allows the browser to skip much of the rendering work for non-hero sections until they are close to the viewport, while the intrinsic size hint helps reserve layout space.

### 4. Reduce expensive backdrop blur

**Current CSS:**

```css
header {
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}

.glass, .console, .console-body, .console-foot,
.skill, .project, .research, .contact, .ticker,
.role, .about-card, .focus-card, .stat-card,
.info-card, .panel, .card {
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px);
}
```

The visual treatment is retained with smaller blur radii to reduce the cost of painting translucent elements.

### 5. Use a viewport-based scanline animation

**Current CSS:**

```css
.scan-beam {
  animation: singleScanline 7s linear infinite;
  will-change: transform;
}

@keyframes singleScanline {
  from { transform: translateY(0); }
  to   { transform: translateY(100vh); }
}
```

The animation uses the viewport height directly. It does not need JavaScript to measure document height or observe resize events.

### 6. Respect reduced-motion preferences

**Current CSS:**

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }

  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

The related JavaScript also checks the preference before creating the reveal observer:

```js
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const items = document.querySelectorAll('.reveal');

if (!reduced && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  }), { threshold: .08 });

  items.forEach(el => io.observe(el));
} else {
  items.forEach(el => el.classList.add('visible'));
}
```

This avoids unnecessary reveal-animation setup for users who request reduced motion and provides a visible fallback.

## After optimisation

The successful after-audit on 30 November 2026 at 11:37 PM (GMT+5) reported:

| Metric | Before | After |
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

Performance improved by 57 points. FCP decreased by 1.2 seconds, LCP by 4.2 seconds, TBT by 1,080 milliseconds, and Speed Index by 11.6 seconds. CLS remained at zero.

**Test profile:** Lighthouse 13.5.0, Chromium 158.0.0.0, Moto G Power emulation, Mobile, Slow 4G throttling, initial page load.

## Remaining findings

The after-audit still reported 3.3 seconds of main-thread work, eight long main-thread tasks, and a back/forward cache failure reason. Best Practices remained at 96. These are recorded as follow-up items rather than being described as fixed.

Earlier runs on 30 November were excluded from the comparison because one was affected by a Chrome extension warning and another ended with `NO_FCP`. The successful 11:37 PM run is used as the after result.

## Validation steps

1. Open the live portfolio in Chrome.
2. Open DevTools → Lighthouse.
3. Select Mobile and Performance.
4. Run an initial page-load audit with the browser in the foreground.
5. Record Performance, FCP, LCP, TBT, CLS and Speed Index.
6. Compare the results using the same device emulation, throttling and Lighthouse version where possible.

## Evidence

The baseline and after-audit measurements are documented above from the recorded Lighthouse results. Add the original Lighthouse screenshots or exported HTML reports to `Task-01/Evidence/` when available. No screenshot is claimed as attached by this report.

## Conclusion

The portfolio's recorded mobile Performance score increased from 37 to 94 after the documented front-end changes. The source excerpts show how analytics loading, font requests, off-screen rendering, blur effects and motion handling were adjusted. Remaining Lighthouse findings are listed transparently for future work.

---

**Prepared by Hafsa Khan**  
NEXLEVR Cloud Security Internship · Intermediate Track
