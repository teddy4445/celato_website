# Celato site — developer handoff

## What's here

```
index.html          the entire site
assets/hero.jpg     hero photograph (fallback)
assets/hero.webp    hero photograph (served first where supported)
```

Keep `assets/` in the same directory as `index.html`. That's the whole deployment — no build step, no package manager, no framework. Drop it on any static host (Netlify, Vercel, S3, nginx, GitHub Pages) and it works.

Everything else is inline: all CSS, all JavaScript, the logo, every diagram, the favicon.

---

## Three things that need doing before launch

### 1. Wire up the form — required

`#contactForm` currently validates the email and shows a confirmation message, but **submits nothing**. The handler is at the bottom of `index.html`, commented `// form — front-end only`.

Fields: `role` (Pharma / Hospital / Investor), `name`, `email`, `org`, `msg`.

Point it at whatever you use — Formspree, HubSpot, a Lambda, your own endpoint. Keep the existing success message; the copy promises a reply within one business day.

### 2. Replace the hero photo — recommended

`assets/hero.jpg` is 1280×720. Stretched across a full-height hero it looks soft on a retina display. A ~2400px-wide version of the same shot dropped over both files fixes it with no code change.

Also confirm the licence covers commercial web use.

### 3. Decide on the font

Inter loads from Google Fonts via a `<link>` in `<head>`. If you'd rather not depend on a third party — or you have EU privacy concerns about Google Fonts — self-host it and swap the link. The stack falls back to system sans, so a failed load degrades gracefully.

---

## Notes

**Animations** are SMIL (`<animate>`, `<animateMotion>`) inside inline SVG — no JS, no library. They pause automatically when the visitor has reduced-motion enabled.

**The nav** goes transparent with a white logo over the hero, then swaps to the light version on scroll. Handled in the `onScroll` function.

**Section IDs** used by the nav: `#sponsors`, `#how`, `#hospitals`, `#governance`, `#contact`, `#problem`.

**Content flags:**
- The trust strip says "Piloted at a leading pediatric medical center" — confirm before naming the hospital.
- Both diagram panels are illustrative, not live product screenshots.

**Colours** are CSS custom properties in `:root`. Note that the variable names `--indigo` and `--violet` are historical — they hold teal values now (`#0F766E`, `#14B8A6`). Rename if it bothers you, but change every reference.

---

## Logo

Full asset pack (SVG, PNG, PDF, app icons, usage rules) ships separately as `Celato-Logo-Pack.zip`. The wordmark there is outlined — no font dependency.

The logo inside `index.html` is drawn as inline SVG with live text, so it renders in Inter. If you want it identical to the pack, swap in the outlined path from `celato-logo/svg/celato-logo-primary.svg`.
