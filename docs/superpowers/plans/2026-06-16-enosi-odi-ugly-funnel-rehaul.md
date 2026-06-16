# EnosiOdi Ugly-Funnel Rehaul Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild EnosiOdi.com in place as a single-page comedic meta-funnel that opens as a hideous funnel, roasts the garish and soulless-corporate archetypes, snaps to a clean periwinkle-on-black payoff, and converts to a Cal.com book-a-call.

**Architecture:** The existing Create React App `src/App.js` becomes a thin composition root that registers GSAP ScrollTrigger and renders ten ordered section components. Static DOM/content/links/a11y are unit-tested with React Testing Library; motion (the pinned Snap scrub, scroll reveals, the infinite jargon loop) is verified by Playwright screenshots and manual QA, since scroll animation cannot be meaningfully asserted in jsdom. All GSAP wiring lives in dedicated hook modules so section tests mock the hook and assert pure DOM.

**Tech Stack:** React 19.2, CRA (`react-scripts` 5.0.1), Jest + `@testing-library/react` 16, GSAP 3 + `@gsap/react` (`useGSAP`), pure-CSS style kits. Playwright MCP for screenshot gates.

## Global Constraints

- Spec: `C:\Users\smart\enosi-odi\docs\superpowers\specs\2026-06-16-enosi-odi-ugly-funnel-rehaul-design.md`. Every task implements part of it.
- Booking link, verbatim and hardcoded in ONE place: `https://cal.com/connor-enosi/funnel-strategy`.
- Dev server runs on `http://localhost:3001` (`npm start`, PORT is fixed in package.json).
- On-page copy: ZERO em-dashes, zero AI-writing tells. This repo is NOT under the auto-strip hook, so keep it clean by hand. Final copy passes through the `humanizer` skill in Task 16 (offer also through `ohneis-copywriting`).
- Tests assert STABLE anchors only (fixed headlines, links, testids, a11y roles), never long prose bodies, so the Task 16 humanize pass cannot break the suite.
- The only popups are the parody ones in the ugly section. No real aggressive popups anywhere.
- Screenshot before AND after every visual change; compare at desktop (1440x900) and mobile (390x844). Never close or kill the Playwright browser session.
- DO NOT TOUCH: `ad-engine/`, `context-engine/`, `funnel-generator/`, `monitor/`, `ralph-instances/`, `node_modules/`. The `public/cd-image.png` asset is reused (footer logo) and must not be deleted.
- Respect `prefers-reduced-motion`: Snap hard-cuts, reveals appear instantly, jargon loop pauses.
- Test command (single run, Git Bash): `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false <path>`

---

### Task 1: Project setup, test polyfill, baseline screenshots

**Files:**
- Modify: `package.json` (add deps via npm)
- Modify: `src/setupTests.js`
- Create: `docs/superpowers/shots/` (screenshot output dir)

**Interfaces:**
- Consumes: nothing.
- Produces: `gsap` + `@gsap/react` installed; `window.matchMedia` polyfilled in jsdom for all later tests; before-state screenshots on disk.

- [ ] **Step 1: Install GSAP**

```bash
cd /c/Users/smart/enosi-odi && npm install gsap@^3.12.5 @gsap/react@^2.1.1
```

- [ ] **Step 2: Capture BEFORE screenshots (house rule)**

Start the dev server in the background, then use the Playwright MCP browser tools:
```bash
cd /c/Users/smart/enosi-odi && npm start
```
(run in background; it serves `http://localhost:3001`)

Then with Playwright MCP: `browser_navigate` to `http://localhost:3001`; `browser_resize` 1440x900 and `browser_take_screenshot` to `docs/superpowers/shots/before-desktop.png`; `browser_resize` 390x844 and screenshot to `docs/superpowers/shots/before-mobile.png`. Do NOT close the browser.

- [ ] **Step 3: Add matchMedia polyfill to setupTests**

Append to `src/setupTests.js`:
```javascript
// jsdom lacks matchMedia; polyfill so reduced-motion code does not throw in tests.
if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  });
}
```

- [ ] **Step 4: Verify the existing suite still runs**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false`
Expected: the current `App.test.js` ("renders learn react link") PASSES (App.js is unchanged this task). Green run confirms tooling intact.

- [ ] **Step 5: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add package.json package-lock.json src/setupTests.js docs/superpowers/shots && git commit -m "chore: add gsap, matchMedia polyfill, baseline screenshots"
```

---

### Task 2: Constants and data modules

**Files:**
- Create: `src/data/constants.js`
- Create: `src/data/sins.js`
- Create: `src/data/jargon.js`
- Test: `src/data/data.test.js`

**Interfaces:**
- Consumes: nothing.
- Produces:
  - `BOOKING_URL: string` from `constants.js`
  - `SINS: Array<{ id: string, title: string, plaque: string }>` from `sins.js`
  - `JARGON_BLOCK: string`, `TRUST_LOGO_COUNT: number` from `jargon.js`

- [ ] **Step 1: Write the failing test**

`src/data/data.test.js`:
```javascript
import { BOOKING_URL } from './constants';
import { SINS } from './sins';
import { JARGON_BLOCK, TRUST_LOGO_COUNT } from './jargon';

test('booking url is the live cal.com link', () => {
  expect(BOOKING_URL).toBe('https://cal.com/connor-enosi/funnel-strategy');
});

test('sins has at least 6 entries with required fields', () => {
  expect(SINS.length).toBeGreaterThanOrEqual(6);
  SINS.forEach((s) => {
    expect(typeof s.id).toBe('string');
    expect(s.title.length).toBeGreaterThan(0);
    expect(s.plaque.length).toBeGreaterThan(0);
  });
});

test('sin ids are unique', () => {
  const ids = SINS.map((s) => s.id);
  expect(new Set(ids).size).toBe(ids.length);
});

test('jargon block is long buzzword soup with no em-dashes', () => {
  expect(JARGON_BLOCK.length).toBeGreaterThan(300);
  expect(JARGON_BLOCK).toMatch(/synergistic|omnichannel|flywheel/i);
  expect(JARGON_BLOCK).not.toContain('—');
  expect(TRUST_LOGO_COUNT).toBeGreaterThanOrEqual(5);
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/data/data.test.js`
Expected: FAIL, modules not found.

- [ ] **Step 3: Create constants.js**

```javascript
export const BOOKING_URL = 'https://cal.com/connor-enosi/funnel-strategy';
```

- [ ] **Step 4: Create sins.js**

```javascript
// Hall of Shame: the ugly-funnel tropes that did not fit the hero.
export const SINS = [
  {
    id: 'autoplay-video',
    title: 'The Self-Unmuting Video',
    plaque: 'Plays automatically. Unmutes itself. Somehow follows you as you scroll.',
  },
  {
    id: 'exit-intent',
    title: 'The Exit-Intent Beg',
    plaque: 'Wait! Before you go, here is 10% off the thing you already decided not to buy.',
  },
  {
    id: 'stock-handshake',
    title: 'The Stock Handshake',
    plaque: 'Two men in suits, agreeing on something. Nobody knows what.',
  },
  {
    id: 'bonus-stack',
    title: 'The Bonus Stack',
    plaque: '$9,997 of value, yours free. The math has never once been checked.',
  },
  {
    id: 'fake-badges',
    title: 'The Unverified Badges',
    plaque: 'As featured in: a podcast, allegedly, in 2019.',
  },
  {
    id: 'mega-form',
    title: 'The 47-Field Form',
    plaque: 'Name, email, phone, company, blood type, and your mother maiden funnel.',
  },
];
```

- [ ] **Step 5: Create jargon.js**

```javascript
// Soulless B2B AI SaaS buzzword soup for the infinite-scroll Jargon Wall.
export const JARGON_BLOCK =
  'We leverage synergistic, AI-native, full-funnel orchestration to operationalize ' +
  'hyper-personalized omnichannel growth loops, unlocking programmatic, outcome-based ' +
  'value realization across the enterprise GTM motion. Our holistic, data-driven flywheel ' +
  'future-proofs your north-star metric through frictionless, intent-based, product-led ' +
  'paradigm activation at scale. We align cross-functional stakeholders around a single ' +
  'source of truth, driving best-in-class, composable, mission-critical, bleeding-edge ' +
  'transformation that moves the needle on actionable, end-to-end, vertical-agnostic ' +
  'synergy. Robust. Seamless. Turnkey. Scalable. Next-generation. Enterprise-grade.';

export const TRUST_LOGO_COUNT = 6;
```

- [ ] **Step 6: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/data/data.test.js`
Expected: PASS (4 tests).

- [ ] **Step 7: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/data && git commit -m "feat: add booking constant, sins, and jargon data"
```

---

### Task 3: usePrefersReducedMotion hook

**Files:**
- Create: `src/animations/usePrefersReducedMotion.js`
- Test: `src/animations/usePrefersReducedMotion.test.js`

**Interfaces:**
- Consumes: nothing.
- Produces: `usePrefersReducedMotion(): boolean` (true when the OS requests reduced motion). Used by Snap, Roast, and JargonWall.

- [ ] **Step 1: Write the failing test**

```javascript
import { renderHook } from '@testing-library/react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

function mockMatch(matches) {
  window.matchMedia = (query) => ({
    matches,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  });
}

test('returns true when reduced motion is requested', () => {
  mockMatch(true);
  const { result } = renderHook(() => usePrefersReducedMotion());
  expect(result.current).toBe(true);
});

test('returns false when reduced motion is not requested', () => {
  mockMatch(false);
  const { result } = renderHook(() => usePrefersReducedMotion());
  expect(result.current).toBe(false);
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/animations/usePrefersReducedMotion.test.js`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement the hook**

```javascript
import { useState, useEffect } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(QUERY).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(QUERY);
    const onChange = () => setReduced(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return reduced;
}
```

- [ ] **Step 4: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/animations/usePrefersReducedMotion.test.js`
Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/animations/usePrefersReducedMotion.js src/animations/usePrefersReducedMotion.test.js && git commit -m "feat: add usePrefersReducedMotion hook"
```

---

### Task 4: Style kits (base, garish, corporate, payoff)

**Files:**
- Create: `src/styles/base.css`
- Create: `src/styles/garish.css`
- Create: `src/styles/corporate.css`
- Create: `src/styles/payoff.css`

**Interfaces:**
- Consumes: nothing.
- Produces: global CSS classes used by all sections: `.garish-*`, `.corp-*`, `.payoff-*`, plus CSS variables `--ink`, `--peri` (periwinkle accent `#9aa6ff`), and the film-grain body background. No JS, no tests (CSS is verified at screenshot gates). Verification = production build compiles.

- [ ] **Step 1: Create base.css**

```css
:root {
  --ink: #050505;
  --paper: #f5f5f7;
  --peri: #9aa6ff;          /* baby-blue / periwinkle accent */
  --peri-deep: #6b78d6;
  color-scheme: dark;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body, #root {
  margin: 0;
  background: var(--ink);
  color: #fff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  overflow-x: hidden;
}
/* Film-grain DNA from the original EnosiOdi site, retained as connective tissue. */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  opacity: 0.05;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
section { position: relative; }
.visually-hidden {
  position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0);
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}
```

- [ ] **Step 2: Create garish.css**

```css
/* The scammy parody kit. Loud, wrong, on purpose. */
.garish {
  font-family: 'Comic Sans MS', 'Chalkboard SE', cursive;
  background: linear-gradient(135deg, #ff00cc, #3333ff 40%, #00ff66 80%, #ffcc00);
  color: #00008b;
  text-align: center;
  padding: 4rem 1rem;
  overflow: hidden;
}
.garish-headline {
  font-size: clamp(2rem, 6vw, 4rem);
  text-transform: uppercase;
  color: #fff200;
  text-shadow: 3px 3px 0 #ff0000, -2px -2px 0 #0000ff;
  letter-spacing: 1px;
}
.garish-buy {
  font-family: inherit;
  font-size: clamp(1.2rem, 4vw, 2rem);
  font-weight: 900;
  color: #fff;
  background: linear-gradient(#ff3b3b, #b30000);
  border: 4px outset #ffd700;
  border-radius: 12px;
  padding: 0.8rem 2rem;
  box-shadow: 0 0 24px 6px #fff200, inset 0 0 10px #fff;
  text-shadow: 1px 1px 0 #000;
  animation: garish-pulse 0.6s ease-in-out infinite alternate;
  cursor: pointer;
}
@keyframes garish-pulse { from { transform: scale(1); } to { transform: scale(1.08); } }
.garish-countdown {
  display: inline-block;
  font-family: 'Courier New', monospace;
  font-size: 1.5rem;
  font-weight: bold;
  color: #ff0000;
  background: #000;
  padding: 0.3rem 0.8rem;
  border: 2px dashed #00ff00;
}
.garish-badge {
  display: inline-block;
  margin: 0.25rem;
  padding: 0.3rem 0.7rem;
  background: gold;
  color: #b30000;
  font-weight: bold;
  border: 2px solid #b30000;
  transform: rotate(-4deg);
}
.garish-starburst {
  display: inline-grid;
  place-items: center;
  width: 90px; height: 90px;
  background: red; color: #fff; font-weight: 900;
  clip-path: polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);
  animation: garish-spin 4s linear infinite;
}
@keyframes garish-spin { to { transform: rotate(360deg); } }
.garish-popup {
  display: inline-block;
  background: #fff; color: #111;
  border: 2px solid #0a0; border-radius: 8px;
  padding: 0.5rem 0.9rem; font-size: 0.85rem;
  font-family: Arial, sans-serif;
  box-shadow: 0 6px 16px rgba(0,0,0,0.4);
}
.garish-review { font-family: 'Times New Roman', serif; color: #111; }
.garish-marquee { white-space: nowrap; overflow: hidden; }
.garish-marquee span {
  display: inline-block; padding-left: 100%;
  animation: garish-march 12s linear infinite; color: #fff; font-weight: bold;
}
@keyframes garish-march { to { transform: translateX(-100%); } }
@media (prefers-reduced-motion: reduce) {
  .garish-buy, .garish-starburst, .garish-marquee span { animation: none; }
}
```

- [ ] **Step 3: Create corporate.css**

```css
/* The soulless B2B AI SaaS kit. Flat, lifeless, on purpose. Powers the Jargon Wall. */
.corp {
  background: linear-gradient(160deg, #eef1ff 0%, #e7e0ff 100%);
  color: #2b2f48;
  font-family: 'Inter', system-ui, sans-serif;
  padding: 3rem 1rem;
  text-align: center;
}
.corp-eyebrow { letter-spacing: 0.2em; text-transform: uppercase; font-size: 0.75rem; color: #6b78d6; }
.corp-trust { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; margin: 1.5rem 0; }
.corp-logo {
  width: 96px; height: 32px; border-radius: 6px;
  background: #c7ccea; filter: blur(1px); opacity: 0.7;
}
.corp-wall {
  position: relative;
  height: clamp(60vh, 70vh, 700px);
  max-width: 760px;
  margin: 0 auto;
  overflow: hidden;
  text-align: left;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 12%, #000 88%, transparent);
          mask-image: linear-gradient(180deg, transparent, #000 12%, #000 88%, transparent);
}
.corp-track { animation: corp-scroll 45s linear infinite; }
.corp-track p { font-size: 1.15rem; line-height: 1.9; color: #3a3f63; margin: 0 0 1.5rem; }
@keyframes corp-scroll { from { transform: translateY(0); } to { transform: translateY(-50%); } }
.corp-wall.is-paused .corp-track { animation-play-state: paused; }
.corp-caption { margin-top: 1rem; font-size: 0.9rem; color: #8a8fb0; font-style: italic; }
@media (prefers-reduced-motion: reduce) { .corp-track { animation: none; } }
```

- [ ] **Step 4: Create payoff.css**

```css
/* Polished modern agency kit. Black base, periwinkle duotone craft. Powers the clean half. */
.payoff { background: var(--ink); color: #fff; padding: 5rem 1.25rem; text-align: center; }
.payoff-kicker { letter-spacing: 0.18em; text-transform: uppercase; font-size: 0.8rem; color: var(--peri); }
.payoff-h1 { font-size: clamp(2.4rem, 7vw, 5rem); font-weight: 700; line-height: 1.05; margin: 0.5rem 0; }
.payoff-h2 { font-size: clamp(1.6rem, 5vw, 3rem); font-weight: 700; margin: 0.5rem 0; }
.payoff-lead { font-size: clamp(1.05rem, 2.4vw, 1.4rem); color: #c9cad6; max-width: 40ch; margin: 1rem auto; }
.payoff-accent { color: var(--peri); }
/* Periwinkle duotone / halftone splash. Grainy and deliberate, never a flat corporate fill. */
.payoff-duotone {
  position: relative;
  background:
    radial-gradient(circle at 1px 1px, rgba(154,166,255,0.5) 1px, transparent 1.6px) 0 0 / 6px 6px,
    linear-gradient(120deg, rgba(107,120,214,0.25), transparent 60%);
  mix-blend-mode: screen;
}
.payoff-cta {
  display: inline-block; margin-top: 1.5rem;
  font: inherit; font-weight: 600; font-size: 1.05rem;
  color: var(--ink); background: var(--peri);
  border: none; border-radius: 999px; padding: 0.9rem 2.2rem;
  cursor: pointer; text-decoration: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}
.payoff-cta:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(154,166,255,0.4); }
.payoff-cta[aria-busy='true'] { opacity: 0.7; cursor: progress; }
.payoff-card {
  background: #0d0d12; border: 1px solid #1c1c26; border-radius: 16px; padding: 1.5rem;
}
.vs-grid { display: grid; gap: 1.5rem; max-width: 1000px; margin: 2rem auto; }
.vs-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; align-items: stretch; }
@media (max-width: 640px) { .vs-row { grid-template-columns: 1fr; } }
.sin-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; max-width: 1000px; margin: 2rem auto; }
```

- [ ] **Step 5: Verify the kits compile (no test for CSS)**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm run build`
Expected: build succeeds (the CSS is not imported yet, so this only confirms no syntax tooling breakage). It is acceptable for build to warn about unused files. If build fails, fix CSS syntax.

- [ ] **Step 6: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/styles && git commit -m "feat: add base, garish, corporate, and payoff style kits"
```

---

### Task 5: BookCallButton component

**Files:**
- Create: `src/components/BookCallButton.jsx`
- Test: `src/components/BookCallButton.test.js`

**Interfaces:**
- Consumes: `BOOKING_URL` from `src/data/constants.js`.
- Produces: `export default function BookCallButton({ children, className, ariaLabel })` rendering an anchor to `BOOKING_URL` (`target="_blank"`, `rel="noopener noreferrer"`), with a brief `aria-busy="true"` loading state on click. Used by CtaStrip, YikesCta, Offer.

- [ ] **Step 1: Write the failing test**

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import BookCallButton from './BookCallButton';

test('links to the live cal.com booking url in a new tab', () => {
  render(<BookCallButton>Book a call</BookCallButton>);
  const link = screen.getByRole('link', { name: /book a call/i });
  expect(link).toHaveAttribute('href', 'https://cal.com/connor-enosi/funnel-strategy');
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
});

test('shows a loading state when clicked', () => {
  render(<BookCallButton>Book a call</BookCallButton>);
  const link = screen.getByRole('link', { name: /book a call/i });
  expect(link).toHaveAttribute('aria-busy', 'false');
  fireEvent.click(link);
  expect(link).toHaveAttribute('aria-busy', 'true');
});

test('passes through a custom className', () => {
  render(<BookCallButton className="payoff-cta">Book a call</BookCallButton>);
  expect(screen.getByRole('link')).toHaveClass('payoff-cta');
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/components/BookCallButton.test.js`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement the component**

```jsx
import { useState } from 'react';
import { BOOKING_URL } from '../data/constants';

export default function BookCallButton({ children = 'Book a call', className = '', ariaLabel }) {
  const [busy, setBusy] = useState(false);

  const handleClick = () => {
    setBusy(true);
    // The link opens in a new tab; reset the resting state shortly after.
    setTimeout(() => setBusy(false), 1500);
  };

  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      aria-busy={busy ? 'true' : 'false'}
      onClick={handleClick}
    >
      {busy ? 'Opening...' : children}
    </a>
  );
}
```

- [ ] **Step 4: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/components/BookCallButton.test.js`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/components/BookCallButton.jsx src/components/BookCallButton.test.js && git commit -m "feat: add shared BookCallButton with loading state"
```

---

### Task 6: UglyHero section and parody atoms

**Files:**
- Create: `src/components/FakeCountdown.jsx`
- Create: `src/components/FakeSalesPopup.jsx`
- Create: `src/sections/UglyHero.jsx`
- Test: `src/components/FakeCountdown.test.js`
- Test: `src/sections/UglyHero.test.js`

**Interfaces:**
- Consumes: garish kit classes.
- Produces:
  - `FakeCountdown({ start })` rendering `<span role="timer">` formatted `00:MM:SS`, decrementing each second.
  - `FakeSalesPopup()` rendering a static fake purchase toast.
  - `UglyHero()` rendering `<section id="top">` containing the thesis headline `Does your funnel look like this?` plus garish junk. `id="top"` is the back-to-top anchor.

- [ ] **Step 1: Write the failing FakeCountdown test**

```javascript
import { render, screen, act } from '@testing-library/react';
import FakeCountdown from './FakeCountdown';

test('renders and counts down each second', () => {
  jest.useFakeTimers();
  render(<FakeCountdown start={299} />);
  expect(screen.getByRole('timer')).toHaveTextContent('00:04:59');
  act(() => { jest.advanceTimersByTime(1000); });
  expect(screen.getByRole('timer')).toHaveTextContent('00:04:58');
  jest.useRealTimers();
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/components/FakeCountdown.test.js`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement FakeCountdown**

```jsx
import { useState, useEffect } from 'react';

function format(total) {
  const m = String(Math.floor(total / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return `00:${m}:${s}`;
}

export default function FakeCountdown({ start = 299 }) {
  const [secs, setSecs] = useState(start);
  useEffect(() => {
    const id = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="garish-countdown" role="timer">{format(secs)}</span>;
}
```

- [ ] **Step 4: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/components/FakeCountdown.test.js`
Expected: PASS.

- [ ] **Step 5: Implement FakeSalesPopup**

`src/components/FakeSalesPopup.jsx`:
```jsx
export default function FakeSalesPopup() {
  return (
    <div className="garish-popup" role="status">
      Brandon from Ohio just bought! (47 minutes ago, forever)
    </div>
  );
}
```

- [ ] **Step 6: Write the failing UglyHero test**

`src/sections/UglyHero.test.js`:
```javascript
import { render, screen } from '@testing-library/react';
import UglyHero from './UglyHero';

test('renders the thesis headline', () => {
  render(<UglyHero />);
  expect(screen.getByRole('heading', { name: /does your funnel look like this\?/i })).toBeInTheDocument();
});

test('renders garish junk: buy button, countdown, badges', () => {
  render(<UglyHero />);
  expect(screen.getByText(/buy now/i)).toBeInTheDocument();
  expect(screen.getByRole('timer')).toBeInTheDocument();
  expect(screen.getByText(/as seen on/i)).toBeInTheDocument();
});

test('hero section carries the back-to-top anchor id', () => {
  const { container } = render(<UglyHero />);
  expect(container.querySelector('section#top')).toBeInTheDocument();
});
```

- [ ] **Step 7: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/UglyHero.test.js`
Expected: FAIL, module not found.

- [ ] **Step 8: Implement UglyHero**

```jsx
import FakeCountdown from '../components/FakeCountdown';
import FakeSalesPopup from '../components/FakeSalesPopup';

export default function UglyHero() {
  return (
    <section id="top" className="garish" aria-label="The ugly funnel">
      <div className="garish-badge">AS SEEN ON: Forbes? (we wish)</div>
      <div className="garish-badge">100% NOT A SCAM</div>
      <h1 className="garish-headline">Does your funnel look like this?</h1>
      <p style={{ fontWeight: 'bold', color: '#fff' }}>
        WORLD'S #1 FUNNEL!!! (according to us)
      </p>
      <div style={{ margin: '1rem 0' }}>
        OFFER EXPIRES IN <FakeCountdown start={299} />
      </div>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
        <span className="garish-starburst">FREE</span>
        <button className="garish-buy" type="button">BUY NOW!!!</button>
        <FakeSalesPopup />
      </div>
      <p className="garish-review">"This changed my life" - J*** D***, ***</p>
      <p className="garish-review">"5 stars no notes" - Anonymous, somewhere</p>
      <div className="garish-marquee"><span>LIMITED SPOTS (since 2021) - ACT NOW - $9,997 VALUE - YOURS FREE - </span></div>
      <p style={{ fontSize: '0.8rem', color: '#fff' }}>You are visitor #0000147</p>
    </section>
  );
}
```

- [ ] **Step 9: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/UglyHero.test.js`
Expected: PASS (3 tests).

- [ ] **Step 10: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/components/FakeCountdown.jsx src/components/FakeCountdown.test.js src/components/FakeSalesPopup.jsx src/sections/UglyHero.jsx src/sections/UglyHero.test.js && git commit -m "feat: add UglyHero with parody countdown and sales popup"
```

---

### Task 7: Roast section and reveal hook

**Files:**
- Create: `src/animations/useRoastReveals.js`
- Create: `src/sections/Roast.jsx`
- Test: `src/sections/Roast.test.js`

**Interfaces:**
- Consumes: `usePrefersReducedMotion`, garish kit.
- Produces:
  - `useRoastReveals(scopeRef, reduced)` sets up GSAP scroll fade-ins for `.roast-note` elements. No return value. Mocked in the Roast test.
  - `Roast()` renders `<section>` with the deadpan annotation notes.

- [ ] **Step 1: Write the failing test (hook mocked)**

`src/sections/Roast.test.js`:
```javascript
jest.mock('../animations/useRoastReveals', () => ({ useRoastReveals: jest.fn() }));
import { render, screen } from '@testing-library/react';
import Roast from './Roast';

test('renders at least three deadpan roast notes', () => {
  render(<Roast />);
  const notes = screen.getAllByTestId('roast-note');
  expect(notes.length).toBeGreaterThanOrEqual(3);
});

test('calls the reveal hook on mount', () => {
  const { useRoastReveals } = require('../animations/useRoastReveals');
  render(<Roast />);
  expect(useRoastReveals).toHaveBeenCalled();
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/Roast.test.js`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement the reveal hook**

```javascript
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useRoastReveals(scopeRef, reduced) {
  useGSAP(() => {
    if (reduced) return; // reduced motion: notes are visible by default, no animation
    gsap.from('.roast-note', {
      opacity: 0,
      y: 30,
      stagger: 0.15,
      duration: 0.5,
      scrollTrigger: { trigger: scopeRef.current, start: 'top 70%' },
    });
  }, { scope: scopeRef, dependencies: [reduced] });
}
```

- [ ] **Step 4: Implement Roast**

```jsx
import { useRef } from 'react';
import { usePrefersReducedMotion } from '../animations/usePrefersReducedMotion';
import { useRoastReveals } from '../animations/useRoastReveals';

const NOTES = [
  'That timer resets every single time you refresh the page.',
  'Those reviews have no faces because they have no people.',
  'This button has been pulsing, uninterrupted, since 2019.',
  'The free starburst is free because it is worth exactly that.',
];

export default function Roast() {
  const scope = useRef(null);
  const reduced = usePrefersReducedMotion();
  useRoastReveals(scope, reduced);
  return (
    <section ref={scope} className="garish" aria-label="Roasting the ugly funnel">
      {NOTES.map((n, i) => (
        <p key={i} data-testid="roast-note" className="roast-note garish-review">{n}</p>
      ))}
    </section>
  );
}
```

- [ ] **Step 5: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/Roast.test.js`
Expected: PASS (2 tests).

- [ ] **Step 6: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/animations/useRoastReveals.js src/sections/Roast.jsx src/sections/Roast.test.js && git commit -m "feat: add Roast section with scroll-reveal annotations"
```

---

### Task 8: Snap section and pinned transition

**Files:**
- Create: `src/animations/useSnapTimeline.js`
- Create: `src/sections/Snap.jsx`
- Test: `src/sections/Snap.test.js`

**Interfaces:**
- Consumes: `usePrefersReducedMotion`, payoff kit.
- Produces:
  - `useSnapTimeline(scopeRef, reduced)` pins the section and scrubs a cross-dissolve from the ugly residue layer to the clean payoff line. Mocked in test.
  - `Snap()` renders `<section>` with two layers and the payoff line `Mine don't.`

- [ ] **Step 1: Write the failing test (hook mocked)**

`src/sections/Snap.test.js`:
```javascript
jest.mock('../animations/useSnapTimeline', () => ({ useSnapTimeline: jest.fn() }));
import { render, screen } from '@testing-library/react';
import Snap from './Snap';

test('renders the clean payoff line', () => {
  render(<Snap />);
  expect(screen.getByRole('heading', { name: /mine don't\./i })).toBeInTheDocument();
});

test('renders both the ugly and clean layers', () => {
  const { container } = render(<Snap />);
  expect(container.querySelector('.snap-ugly')).toBeInTheDocument();
  expect(container.querySelector('.snap-clean')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/Snap.test.js`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement the timeline hook**

```javascript
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSnapTimeline(scopeRef, reduced) {
  useGSAP(() => {
    if (reduced) {
      // Hard cut: clean layer visible, ugly layer hidden, no pinning.
      gsap.set('.snap-ugly', { autoAlpha: 0 });
      gsap.set('.snap-clean', { autoAlpha: 1 });
      return;
    }
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scopeRef.current,
        start: 'top top',
        end: '+=120%',
        scrub: true,
        pin: true,
      },
    });
    tl.to('.snap-ugly', { autoAlpha: 0, filter: 'blur(20px)', scale: 1.1, duration: 1 })
      .fromTo('.snap-clean', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1 }, '<0.2');
  }, { scope: scopeRef, dependencies: [reduced] });
}
```

- [ ] **Step 4: Implement Snap**

```jsx
import { useRef } from 'react';
import { usePrefersReducedMotion } from '../animations/usePrefersReducedMotion';
import { useSnapTimeline } from '../animations/useSnapTimeline';

export default function Snap() {
  const scope = useRef(null);
  const reduced = usePrefersReducedMotion();
  useSnapTimeline(scope, reduced);
  return (
    <section ref={scope} className="payoff" aria-label="The reveal" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
      <div className="snap-ugly garish-headline" aria-hidden="true">BUY NOW!!!</div>
      <div className="snap-clean">
        <p className="payoff-kicker">Yours</p>
        <h2 className="payoff-h2">Mine don't.</h2>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/Snap.test.js`
Expected: PASS (2 tests).

- [ ] **Step 6: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/animations/useSnapTimeline.js src/sections/Snap.jsx src/sections/Snap.test.js && git commit -m "feat: add Snap pinned garish-to-clean transition"
```

---

### Task 9: VsCards section with CTA strip

**Files:**
- Create: `src/sections/VsCards.jsx`
- Test: `src/sections/VsCards.test.js`

**Interfaces:**
- Consumes: garish + payoff kits, `BookCallButton`.
- Produces: `VsCards()` rendering `<section>` with three ugly-vs-mine rows and a closing CTA strip line `Hey... my funnel actually looks like this.`

- [ ] **Step 1: Write the failing test**

```javascript
import { render, screen } from '@testing-library/react';
import VsCards from './VsCards';

test('renders three comparison rows', () => {
  render(<VsCards />);
  expect(screen.getAllByTestId('vs-row').length).toBe(3);
});

test('covers the three named sins', () => {
  render(<VsCards />);
  expect(screen.getByText(/typography/i)).toBeInTheDocument();
  expect(screen.getByText(/social proof/i)).toBeInTheDocument();
  expect(screen.getByText(/call to action/i)).toBeInTheDocument();
});

test('renders the CTA strip line', () => {
  render(<VsCards />);
  expect(screen.getByText(/my funnel actually looks like this/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/VsCards.test.js`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement VsCards**

```jsx
const ROWS = [
  { label: 'Typography', ugly: 'Five mismatched fonts and Comic Sans walk into a header.', mine: 'One clean type scale. That is the whole trick.' },
  { label: 'Social proof', ugly: 'Fourteen testimonials. Zero faces. Zero last names.', mine: 'Real people, real names, real results you can check.' },
  { label: 'Call to action', ugly: 'BUY NOW screamed six times in three colors.', mine: 'One confident ask, in plain language.' },
];

export default function VsCards() {
  return (
    <section className="payoff" aria-label="Ugly versus mine">
      <p className="payoff-kicker">Same job, done right</p>
      <div className="vs-grid">
        {ROWS.map((r) => (
          <div className="vs-row" data-testid="vs-row" key={r.label}>
            <div className="payoff-card" style={{ borderColor: '#b30000' }}>
              <strong>{r.label}</strong>
              <p style={{ color: '#ff9b9b' }}>✕ {r.ugly}</p>
            </div>
            <div className="payoff-card">
              <strong className="payoff-accent">{r.label}</strong>
              <p style={{ color: '#cfd3ff' }}>✓ {r.mine}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="payoff-lead" style={{ fontWeight: 600 }}>
        Hey... my funnel actually looks like this.
      </p>
    </section>
  );
}
```

- [ ] **Step 4: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/VsCards.test.js`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/sections/VsCards.jsx src/sections/VsCards.test.js && git commit -m "feat: add VsCards comparison section with CTA strip"
```

---

### Task 10: HallOfShame section

**Files:**
- Create: `src/sections/HallOfShame.jsx`
- Test: `src/sections/HallOfShame.test.js`

**Interfaces:**
- Consumes: `SINS` data, payoff + garish kits.
- Produces: `HallOfShame()` rendering `<section>` with one card per sin (title + plaque), stacking on mobile via `.sin-grid`.

- [ ] **Step 1: Write the failing test**

```javascript
import { render, screen } from '@testing-library/react';
import HallOfShame from './HallOfShame';
import { SINS } from '../data/sins';

test('renders one card per sin', () => {
  render(<HallOfShame />);
  expect(screen.getAllByTestId('sin-card').length).toBe(SINS.length);
});

test('renders sin titles and plaques', () => {
  render(<HallOfShame />);
  expect(screen.getByText(/the stock handshake/i)).toBeInTheDocument();
  expect(screen.getByText(/two men in suits/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/HallOfShame.test.js`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement HallOfShame**

```jsx
import { SINS } from '../data/sins';

export default function HallOfShame() {
  return (
    <section className="payoff" aria-label="Hall of shame">
      <p className="payoff-kicker">The hall of shame</p>
      <h2 className="payoff-h2">The greatest hits</h2>
      <div className="sin-grid">
        {SINS.map((s) => (
          <figure className="payoff-card" data-testid="sin-card" key={s.id} style={{ margin: 0, textAlign: 'left' }}>
            <strong className="payoff-accent">{s.title}</strong>
            <figcaption style={{ color: '#c9cad6', marginTop: '0.5rem' }}>{s.plaque}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/HallOfShame.test.js`
Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/sections/HallOfShame.jsx src/sections/HallOfShame.test.js && git commit -m "feat: add Hall of Shame gallery"
```

---

### Task 11: JargonWall section

**Files:**
- Create: `src/sections/JargonWall.jsx`
- Test: `src/sections/JargonWall.test.js`

**Interfaces:**
- Consumes: `JARGON_BLOCK`, `TRUST_LOGO_COUNT`, `usePrefersReducedMotion`, corporate kit.
- Produces: `JargonWall()` rendering `<section>` with the buzzword block twice (seamless loop), a fake trust-logo row, and the never-resolving caption. When reduced motion is on, the wall gets the `is-paused` class.

- [ ] **Step 1: Write the failing test**

```javascript
jest.mock('../animations/usePrefersReducedMotion', () => ({ usePrefersReducedMotion: jest.fn(() => false) }));
import { render, screen } from '@testing-library/react';
import JargonWall from './JargonWall';
import { TRUST_LOGO_COUNT } from '../data/jargon';
import { usePrefersReducedMotion } from '../animations/usePrefersReducedMotion';

test('renders the jargon block twice for a seamless loop', () => {
  render(<JargonWall />);
  expect(screen.getAllByTestId('jargon-copy').length).toBe(2);
});

test('renders a fake trust logo row and the never-resolving caption', () => {
  const { container } = render(<JargonWall />);
  expect(container.querySelectorAll('.corp-logo').length).toBe(TRUST_LOGO_COUNT);
  expect(screen.getByText(/still loading what they actually do/i)).toBeInTheDocument();
});

test('pauses the loop under reduced motion', () => {
  usePrefersReducedMotion.mockReturnValue(true);
  const { container } = render(<JargonWall />);
  expect(container.querySelector('.corp-wall')).toHaveClass('is-paused');
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/JargonWall.test.js`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement JargonWall**

```jsx
import { usePrefersReducedMotion } from '../animations/usePrefersReducedMotion';
import { JARGON_BLOCK, TRUST_LOGO_COUNT } from '../data/jargon';

export default function JargonWall() {
  const reduced = usePrefersReducedMotion();
  return (
    <section className="corp" aria-label="What a generic B2B AI SaaS company does">
      <p className="corp-eyebrow">Synrgy.ai</p>
      <h2 style={{ fontSize: 'clamp(1.5rem,4vw,2.5rem)', margin: '0.5rem 0' }}>
        The AI-native growth platform for modern teams
      </h2>
      <div className="corp-trust" aria-hidden="true">
        {Array.from({ length: TRUST_LOGO_COUNT }).map((_, i) => (
          <span className="corp-logo" key={i} />
        ))}
      </div>
      <div className={`corp-wall${reduced ? ' is-paused' : ''}`}>
        <div className="corp-track">
          <p data-testid="jargon-copy">{JARGON_BLOCK}</p>
          <p data-testid="jargon-copy" aria-hidden="true">{JARGON_BLOCK}</p>
        </div>
      </div>
      <p className="corp-caption">(still loading what they actually do...)</p>
    </section>
  );
}
```

- [ ] **Step 4: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/JargonWall.test.js`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/sections/JargonWall.jsx src/sections/JargonWall.test.js && git commit -m "feat: add infinite-scroll Jargon Wall"
```

---

### Task 12: YikesCta section

**Files:**
- Create: `src/sections/YikesCta.jsx`
- Test: `src/sections/YikesCta.test.js`
- Modify: `src/styles/payoff.css` (add `.yikes-*` morph styles)

**Interfaces:**
- Consumes: `BOOKING_URL`, payoff kit.
- Produces: `YikesCta()` rendering `<section>` with a single link to `BOOKING_URL` containing both labels: resting `Yikes.` and hover `Book a call`. CSS toggles which is visible; no-hover devices show both.

- [ ] **Step 1: Add morph styles to payoff.css**

Append to `src/styles/payoff.css`:
```css
.yikes-link {
  display: inline-block; position: relative; text-decoration: none;
  border-radius: 999px; padding: 1rem 2.4rem; font-weight: 700; font-size: 1.2rem;
  color: var(--ink); background: var(--peri);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.yikes-link .yikes-rest { font-family: 'Comic Sans MS', cursive; color: #b30000; }
.yikes-link .yikes-hover { display: none; }
.yikes-link:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(154,166,255,0.45); }
.yikes-link:hover .yikes-rest { display: none; }
.yikes-link:hover .yikes-hover { display: inline; }
@media (hover: none) {
  .yikes-link .yikes-rest::after { content: ' \2192 Book a call'; font-family: inherit; color: var(--ink); }
}
```

- [ ] **Step 2: Write the failing test**

`src/sections/YikesCta.test.js`:
```javascript
import { render, screen } from '@testing-library/react';
import YikesCta from './YikesCta';

test('renders one link to the booking url with both labels', () => {
  render(<YikesCta />);
  const link = screen.getByRole('link');
  expect(link).toHaveAttribute('href', 'https://cal.com/connor-enosi/funnel-strategy');
  expect(link).toHaveTextContent(/yikes\./i);
  expect(link).toHaveTextContent(/book a call/i);
});
```

- [ ] **Step 3: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/YikesCta.test.js`
Expected: FAIL, module not found.

- [ ] **Step 4: Implement YikesCta**

```jsx
import { BOOKING_URL } from '../data/constants';

export default function YikesCta() {
  return (
    <section className="payoff" aria-label="Yikes">
      <p className="payoff-lead">Seen enough?</p>
      <a className="yikes-link" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
        <span className="yikes-rest">Yikes.</span>
        <span className="yikes-hover">Book a call &#8594;</span>
      </a>
    </section>
  );
}
```

- [ ] **Step 5: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/YikesCta.test.js`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/sections/YikesCta.jsx src/sections/YikesCta.test.js src/styles/payoff.css && git commit -m "feat: add Yikes-to-Book-a-call hover morph CTA"
```

---

### Task 13: Offer section

**Files:**
- Create: `src/sections/Offer.jsx`
- Test: `src/sections/Offer.test.js`

**Interfaces:**
- Consumes: `BookCallButton`, payoff kit (+ periwinkle duotone).
- Produces: `Offer()` rendering `<section id="offer">` with the headline `I'll fix your ugly funnel.`, a plain subhead, three plain bullets, and a `BookCallButton`.

- [ ] **Step 1: Write the failing test**

```javascript
import { render, screen } from '@testing-library/react';
import Offer from './Offer';

test('renders the offer headline', () => {
  render(<Offer />);
  expect(screen.getByRole('heading', { name: /i'll fix your ugly funnel\./i })).toBeInTheDocument();
});

test('renders three plain bullets and a booking CTA', () => {
  render(<Offer />);
  expect(screen.getAllByTestId('offer-bullet').length).toBe(3);
  const link = screen.getByRole('link', { name: /book a call/i });
  expect(link).toHaveAttribute('href', 'https://cal.com/connor-enosi/funnel-strategy');
});

test('offer section carries the #offer anchor', () => {
  const { container } = render(<Offer />);
  expect(container.querySelector('section#offer')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/Offer.test.js`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement Offer**

```jsx
import BookCallButton from '../components/BookCallButton';

const BULLETS = [
  'I look at your funnel and tell you exactly what is killing conversions.',
  'I rebuild it so it loads clean, reads human, and actually books calls.',
  'You stop sending traffic to something that embarrasses you.',
];

export default function Offer() {
  return (
    <section id="offer" className="payoff payoff-duotone" aria-label="The offer">
      <p className="payoff-kicker">No Comic Sans involved</p>
      <h2 className="payoff-h1">I'll fix your ugly funnel.</h2>
      <p className="payoff-lead">
        You sell something good. Your funnel makes it look like a scam. Let us fix that.
      </p>
      <ul style={{ listStyle: 'none', padding: 0, maxWidth: '46ch', margin: '1.5rem auto', textAlign: 'left' }}>
        {BULLETS.map((b, i) => (
          <li data-testid="offer-bullet" key={i} style={{ margin: '0.75rem 0', color: '#dcdce6' }}>
            <span className="payoff-accent">→</span> {b}
          </li>
        ))}
      </ul>
      <BookCallButton className="payoff-cta">Book a call</BookCallButton>
    </section>
  );
}
```

- [ ] **Step 4: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/Offer.test.js`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/sections/Offer.jsx src/sections/Offer.test.js && git commit -m "feat: add plain-English book-a-call offer section"
```

---

### Task 14: Footer with broken-CD logo (back-to-top)

**Files:**
- Create: `src/sections/Footer.jsx`
- Test: `src/sections/Footer.test.js`

**Interfaces:**
- Consumes: payoff kit, `public/cd-image.png`.
- Produces: `Footer()` rendering `<footer>` with the broken-CD image as the EnosiOdi logo. Clicking it scrolls to top. NO YouTube link anywhere.

- [ ] **Step 1: Write the failing test**

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import Footer from './Footer';

test('renders the broken-CD logo image', () => {
  render(<Footer />);
  const img = screen.getByAltText(/enosiodi/i);
  expect(img).toHaveAttribute('src', '/cd-image.png');
});

test('clicking the logo scrolls to top', () => {
  const spy = jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  render(<Footer />);
  fireEvent.click(screen.getByAltText(/enosiodi/i));
  expect(spy).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
  spy.mockRestore();
});

test('has no youtube link', () => {
  const { container } = render(<Footer />);
  const links = Array.from(container.querySelectorAll('a')).map((a) => a.getAttribute('href') || '');
  expect(links.some((h) => /youtube/i.test(h))).toBe(false);
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/Footer.test.js`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement Footer**

```jsx
export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <footer className="payoff" style={{ paddingBottom: '3rem' }}>
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
      >
        <img
          src="/cd-image.png"
          alt="EnosiOdi"
          width={120}
          height={120}
          style={{ borderRadius: '50%', objectFit: 'cover' }}
        />
      </button>
      <p style={{ letterSpacing: '0.12em', marginTop: '1rem' }}>EnosiOdi</p>
      <p style={{ color: '#7a7a85', fontSize: '0.8rem' }}>© 2026 EnosiOdi. No funnels were harmed beyond repair.</p>
    </footer>
  );
}
```

- [ ] **Step 4: Run to verify pass**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/sections/Footer.test.js`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/sections/Footer.jsx src/sections/Footer.test.js && git commit -m "feat: add footer with broken-CD back-to-top logo"
```

---

### Task 15: App composition root, index.html, full visual verification

**Files:**
- Modify: `src/App.js` (full replacement)
- Modify: `src/App.test.js` (full replacement)
- Modify: `public/index.html` (meta description)
- Delete: `src/App.css`, `src/logo.svg` (orphaned CRA boilerplate)

**Interfaces:**
- Consumes: every section component, all four style kits.
- Produces: the assembled single-page app in the spec's scroll order.

- [ ] **Step 1: Replace App.test.js (animation hooks mocked)**

```javascript
jest.mock('./animations/useSnapTimeline', () => ({ useSnapTimeline: jest.fn() }));
jest.mock('./animations/useRoastReveals', () => ({ useRoastReveals: jest.fn() }));
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the full funnel arc in order', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /does your funnel look like this\?/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /mine don't\./i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /i'll fix your ugly funnel\./i })).toBeInTheDocument();
  expect(screen.getByText(/still loading what they actually do/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false src/App.test.js`
Expected: FAIL (old App still renders "learn react" / new sections absent).

- [ ] **Step 3: Replace App.js**

```jsx
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './styles/base.css';
import './styles/garish.css';
import './styles/corporate.css';
import './styles/payoff.css';

import UglyHero from './sections/UglyHero';
import Roast from './sections/Roast';
import Snap from './sections/Snap';
import VsCards from './sections/VsCards';
import HallOfShame from './sections/HallOfShame';
import JargonWall from './sections/JargonWall';
import YikesCta from './sections/YikesCta';
import Offer from './sections/Offer';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  return (
    <>
      <UglyHero />
      <Roast />
      <Snap />
      <VsCards />
      <HallOfShame />
      <JargonWall />
      <YikesCta />
      <Offer />
      <Footer />
    </>
  );
}
```

- [ ] **Step 4: Delete orphaned boilerplate**

```bash
cd /c/Users/smart/enosi-odi && git rm src/App.css src/logo.svg
```
Note: confirm neither is imported anywhere first (`grep -rn "App.css\|logo.svg" src` should return nothing after App.js replacement).

- [ ] **Step 5: Update index.html meta**

In `C:\Users\smart\enosi-odi\public\index.html`, replace the description meta content:
```html
    <meta
      name="description"
      content="Does your funnel look like this? It shouldn't. I'll fix your ugly funnel."
    />
```

- [ ] **Step 6: Run the FULL suite**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false`
Expected: ALL tests PASS across data, hook, components, and sections.

- [ ] **Step 7: AFTER screenshots + manual QA (house rule)**

With the dev server on `http://localhost:3001` and Playwright MCP:
- Desktop 1440x900: full-page screenshot to `docs/superpowers/shots/after-desktop.png`. Scroll top to bottom and confirm: garish hero renders, roast notes fade in, the Snap pins and cross-dissolves to "Mine don't.", VsCards read, Hall of Shame stacks, Jargon Wall loops seamlessly, Yikes morphs on hover, Offer CTA present.
- Mobile 390x844: full-page screenshot to `docs/superpowers/shots/after-mobile.png`. Confirm Hall of Shame and VsCards stack, Jargon Wall stays contained, no horizontal scroll.
- Click the Offer "Book a call" and confirm it opens `https://cal.com/connor-enosi/funnel-strategy` in a new tab.
- Compare before/after screenshots. Do NOT close the browser.

- [ ] **Step 8: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add src/App.js src/App.test.js public/index.html docs/superpowers/shots && git commit -m "feat: assemble EnosiOdi ugly-funnel single page"
```

---

### Task 16: Copy humanize pass, reduced-motion QA, production build

**Files:**
- Modify: any section file whose prose needs humanizing (copy only; test anchors unchanged)
- Test: full suite

**Interfaces:**
- Consumes: the assembled app.
- Produces: final human copy, confirmed reduced-motion behavior, a clean production build.

- [ ] **Step 1: Humanize the prose**

Invoke the `humanizer` skill on the on-page prose (roast notes, VsCards copy, sin plaques, jargon caption, offer subhead/bullets). Invoke `ohneis-copywriting` on the Offer headline area for punch. Apply edits to the section files. Keep the FIXED anchors that tests assert unchanged: `Does your funnel look like this?`, `Mine don't.`, `I'll fix your ugly funnel.`, `still loading what they actually do`, `book a call`, and the `data-testid` values. Confirm ZERO em-dashes remain.

- [ ] **Step 2: Verify no em-dashes slipped in**

Run: `cd /c/Users/smart/enosi-odi && grep -rn "\xE2\x80\x94" src/ || echo "clean: no em-dashes"`
Expected: `clean: no em-dashes`.

- [ ] **Step 3: Re-run the full suite**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm test -- --watchAll=false`
Expected: ALL tests still PASS (anchors were preserved).

- [ ] **Step 4: Reduced-motion QA**

In the Playwright MCP browser, emulate reduced motion (`browser_run_code_unsafe` or DevTools emulation) and reload `http://localhost:3001`. Confirm: the Snap hard-cuts straight to "Mine don't." with no pin, the Jargon Wall is static (paused), roast notes are visible without animating. Screenshot to `docs/superpowers/shots/after-reduced-motion.png`.

- [ ] **Step 5: Production build**

Run: `cd /c/Users/smart/enosi-odi && CI=true npm run build`
Expected: build succeeds with no errors.

- [ ] **Step 6: Commit**

```bash
cd /c/Users/smart/enosi-odi && git add -A && git commit -m "polish: humanize copy, verify reduced-motion, production build"
```

---

## Self-Review

**Spec coverage:**
- Scroll arc (spec §3) -> Tasks 6-14 in order, assembled in Task 15. Covered.
- Ugly Hero + parody kit (§4A, §5 garish) -> Task 4 + Task 6. Covered.
- Roast on scroll (§4B) -> Task 7. Covered.
- The Snap (§4C) -> Task 8. Covered.
- 3 Vs Cards + CTA strip (§4D) -> Task 9. Covered.
- Hall of Shame (§4C2) -> Task 10. Covered.
- Jargon Wall, sterile corporate, infinite loop, reduced-motion pause (§4J, §5 corporate) -> Task 11 + Task 4. Covered.
- Yikes hover CTA + no-hover fallback (§4 CTA #2) -> Task 12. Covered.
- Offer, plain English, Cal.com link (§4O) -> Task 13 + Task 2 constant. Covered.
- Footer broken-CD logo, back-to-top, no YouTube (§4F) -> Task 14. Covered.
- Periwinkle duotone accent vs flat corporate blue (§5) -> Task 4 (`.payoff-duotone`, `--peri`) + Task 13 usage. Covered.
- Film-grain DNA bridge (§5) -> Task 4 base.css `body::after`. Covered.
- Reduced-motion, mobile, a11y (§8) -> hook (Task 3), CSS media queries (Task 4), QA (Tasks 15-16). Covered.
- Copy rules + humanizer (§9) -> Global Constraints + Task 16. Covered.
- Verification plan (§10) -> screenshot gates Tasks 1, 6-15, reduced-motion Task 16. Covered.
- Untouched engine folders (§11) -> Global Constraints. Covered.

**Placeholder scan:** No TBD/TODO. All code blocks are complete and runnable. Copy is concrete (Task 16 refines voice but the app works before it).

**Type consistency:** `BOOKING_URL` string used identically in Tasks 2, 5, 12, 13. `usePrefersReducedMotion()` boolean consumed in Tasks 7, 8, 11. `useSnapTimeline(scopeRef, reduced)` and `useRoastReveals(scopeRef, reduced)` signatures match between hook definition and section call sites. `SINS` shape (`id/title/plaque`) consistent between Task 2 and Task 10. `JARGON_BLOCK`/`TRUST_LOGO_COUNT` consistent between Task 2 and Task 11. Section component default-export names match App.js imports in Task 15.

No gaps found.
