# EnosiOdi.com Rehaul — "Does Your Funnel Look Like This?"

Design spec. 2026-06-16. Connor Enosi (EnosiOdi personal brand).

## 1. Goal

Rehaul the EnosiOdi.com site from a one-image splash into a single-page comedic meta-funnel. The page mocks ugly, scammy, and soulless marketing funnels, then quietly becomes the slick, plain-spoken funnel it was making fun of, and converts to a book-a-call. The page itself is the proof of the offer. A meta-play on Connor's own marketing.

The offer behind the call: a personal-brand "I'll fix your ugly funnel" service fronted by Connor.

## 2. Strategy / why it works

Two archetypes of bad marketing get roasted, back to back:

1. The **garish scammy funnel** (loud, wrong, Comic Sans, fake scarcity).
2. The **soulless corporate B2B AI SaaS** site (jargon nobody says, sterile blue gradients).

The visual and tonal whiplash between that junk and the clean payoff is the entire argument. By the time the offer arrives in plain English, it reads as obviously better because the reader just scrolled through everything it is not. No claims needed. The contrast does the selling.

## 3. Information architecture (scroll order)

```
[A]  UGLY HERO          page opens AS a hideous funnel. "Does your funnel look like this?"
[A]  ROAST ON SCROLL    deadpan annotations call out each crime as it passes
[A]  THE SNAP           garish styling melts/snaps to clean black. "Mine don't."
[B]  3 VS CARDS         three specific sins, ugly cross / mine check
     CTA STRIP #1       "Hey... my funnel actually looks like this."
[C]  HALL OF SHAME      remaining ugly tropes as a roast gallery, deadpan plaques
[J]  JARGON WALL        infinite-scroll buzzword soup, sterile-corporate flavor of bad
     CTA #2 (hover)     resting label "Yikes." morphs on hover to "Book a call"
[O]  OFFER / BOOK CALL  refreshingly plain English. "I'll fix your ugly funnel."
[F]  FOOTER             broken-CD logo (back-to-top), EnosiOdi wordmark
```

## 4. Segment specs

### 4A. Ugly Hero
- **Purpose:** open the page literally as the ugly funnel so the premise is instant.
- **Content:** garish hero rendered as real interactive junk (not images). Includes: ALL-CAPS multi-exclamation headline in Comic Sans, rainbow + lime + hot-pink gradient, 3D bevel glow "BUY NOW!!!" button, fake countdown "OFFER EXPIRES IN 00:04:59", stacked "AS SEEN ON: Forbes? (we wish)" badges, spinning "FREE" starburst, fake live-sales popup ("Brandon from Ohio just bought!"), visitor counter "#0000147", faceless 5-star reviews ("J\*\*\* D\*\*\*"), giant fake video play button, marquee, "$9,997 VALUE", "100% NOT A SCAM" guarantee, "limited spots (since 2021)".
- **The real headline overlay:** "Does your funnel look like this?" reads as part of the joke at first, then becomes the thesis.

### 4B. Roast on scroll
- **Purpose:** narrate the crimes so the humor is explicit, not just implied.
- **Behavior:** as the hero scrolls, deadpan annotations fade in pointing at each element. Examples (final copy via humanizer): "that timer resets every time you refresh", "those reviews have no faces because they have no people", "this button has been pulsing since 2019".

### 4C. The Snap (signature moment)
- **Purpose:** the payoff turn. Garish becomes clean in one cinematic beat.
- **Behavior:** pinned scroll transition (GSAP ScrollTrigger pin + scrub). The rainbow drains to black, bevels flatten, junk elements stagger out, Comic Sans resolves to clean type. Lands on one clean line: "Mine don't."
- **Implementation:** two layered states (ugly layer over clean layer) cross-dissolved on scrub, with junk elements staggered out via a timeline. Reduced-motion: skip the pin, hard cut straight to "Mine don't."

### 4D. 3 Vs Cards (the B blend)
- **Purpose:** three skimmable, screenshot-able specific contrasts.
- **Content:** three cards, each "ugly cross / mine check":
  1. **Typography:** "5 mismatched fonts + Comic Sans" vs "one clean type scale".
  2. **Social proof:** "14 faceless testimonials" vs "real named results".
  3. **CTAs:** "BUY NOW!!! six times" vs "one confident ask".
- **Styling:** the ugly side uses the garish kit in miniature, the right side uses the clean payoff kit. Side-by-side per card.

### CTA Strip #1
- After the three cards, a clean confident strip: "Hey... my funnel actually looks like this." Links to the offer (smooth scroll) and reinforces the clean aesthetic.

### 4C2. Hall of Shame (the C blend)
- **Purpose:** the remaining tropes that did not fit the hero, as a roast gallery.
- **Content:** gallery of trope cards, each with a deadpan museum plaque. Tropes: autoplay video that unmutes itself, exit-intent popup begging you to stay, the stock-photo handshake, the rocket-ship "we're launching" graphic, the $9,997 bonus stack, the "as featured in" logos no one verified, the 47-field opt-in form.
- **Mobile:** stacks vertically. No horizontal-scroll trap.

### 4J. Jargon Wall (new)
- **Purpose:** roast the soulless-corporate archetype. Sets up the offer to read as plain English.
- **Mechanic:** a contained fixed-height panel (clamp ~60-75vh, overflow hidden) whose inner text auto-scrolls and loops forever, seamlessly. The page scrolls normally; only the panel is "infinite". Soft fade mask top and bottom. A deadpan caption underneath that never resolves: "(still loading what they actually do...)".
- **Styling:** NOT garish. Sterile generic B2B SaaS: soft blue-to-purple gradient, generic geometric sans, a fake "Trusted by 10,000+ teams" row of blurred logo rectangles. Soulless, not loud. Shows range against the garish half.
- **Voice sample (final via humanizer):** "We leverage synergistic, AI-native, full-funnel orchestration to operationalize hyper-personalized omnichannel growth loops, unlocking programmatic, outcome-based value realization across the enterprise GTM motion. Our holistic, data-driven flywheel future-proofs your north-star metric through frictionless, intent-based, product-led paradigm activation at scale. Best-in-class. Composable. Mission-critical. Bleeding-edge." ...repeats and continues.
- **Implementation:** inner `.jargon-track` holds the buzzword block twice, CSS `translateY(0 to -50%)` linear infinite (~40-60s) for a seamless loop, `mask-image` gradient for the fades. Reduced-motion: pause the loop, show static, caption swaps to a static line.

### CTA #2 (hover morph)
- **Purpose:** the micro-payoff of the garish-to-clean theme in a single button.
- **Behavior:** resting label "Yikes." with faint ugly-funnel residue styling. On hover it cleanly morphs into "Book a call" in the agency style (opacity + transform label swap). Click opens the booking link in a new tab with a brief pressed/loading state.
- **No-hover devices** (`@media (hover: none)`): show the combined "Yikes -> Book a call", or auto-cycle the morph once on scroll-into-view.

### 4O. Offer / Book a call
- **Purpose:** the conversion. Clean agency payoff, refreshingly plain.
- **Content:** headline "I'll fix your ugly funnel." Subhead in plain English (direction): "You sell something good. Your funnel makes it look like a scam. Let's fix that." Short what-you-get / how-it-works (3 plain bullets). One CTA: "Book a call" -> booking link. One real proof line. No jargon, no fake scarcity, no aggressive popups.
- **Booking link:** `https://cal.com/connor-enosi/funnel-strategy` (live, hardcoded). Stored as a single `BOOKING_URL` constant so it is swappable in one place. Optional future: embed the Cal.com inline widget instead of a link-out.

### 4F. Footer
- **Content:** the broken-CD image becomes the EnosiOdi **logo**, shown only here at the bottom. The YouTube link is removed from it. Clicking the CD smooth-scrolls back to the top of the page (back-to-top). Plus a small "EnosiOdi" wordmark and the year. Clean payoff styling.

## 5. Visual systems

Three deliberate style kits, isolated so each archetype reads as intentional:

- **Garish kit** (`garish` styles): the scammy parody. Loud, wrong, on purpose. Powers the hero, the ugly side of the Vs cards, and the Hall of Shame.
- **Corporate kit** (`corporate` styles): sterile B2B AI SaaS. Soft blue/purple gradient, generic sans, blurred trust logos. Powers the Jargon Wall only.
- **Payoff kit** (`payoff` styles): polished modern agency. Black base, film-grain DNA from the original EnosiOdi site as the bridge, generous space, confident type scale. Powers the Snap landing, CTA strips, the offer, and the footer.

**Accent — periwinkle duotone:** a baby-blue / periwinkle accent appears as a halftone, grain, and duotone texture (not flat fills) splashed across the clean half: behind the Snap landing line, on the offer panel, in the footer. Think grainy duotone images and halftone-dotted accent shapes on black, intentional and crafted.

**Critical separation from the corporate kit:** the Jargon Wall's blue/purple is a flat, soulless gradient that signals bad. The payoff periwinkle is gritty, textured, halftone/duotone, and signals craft. They must never look alike. Corporate blue = smooth and lifeless. EnosiOdi periwinkle = grainy and deliberate. This difference is part of the argument.

The film-grain black from the current site is retained as the connective tissue into the clean half so the payoff still reads as EnosiOdi.

## 6. Technical architecture

- **Rebuild in place** in the existing Create React App project at `C:\Users\smart\enosi-odi`. Replace the single `src/App.js` with a composition root that renders the sections in order and sets up the animation context.
- **Proposed file structure:**
  - `src/App.js` — composition root, GSAP context + ScrollTrigger setup, optional Lenis smooth scroll.
  - `src/sections/` — `UglyHero.jsx`, `Roast.jsx`, `Snap.jsx`, `VsCards.jsx`, `CtaStrip.jsx`, `HallOfShame.jsx`, `JargonWall.jsx`, `YikesCta.jsx`, `Offer.jsx`, `Footer.jsx`.
  - `src/components/` — `BookCallButton.jsx` (shared CTA with loading/ready states -> booking link), plus small parody atoms as needed (`FakeCountdown.jsx`, `FakePopup.jsx`).
  - `src/styles/` — `base.css`, `garish.css`, `corporate.css`, `payoff.css`.
  - `src/data/` — `sins.js` (Hall of Shame entries), `jargon.js` (buzzword blocks), `constants.js` (`BOOKING_URL`).
- **New dependency:** `gsap` (core + ScrollTrigger). `lenis` optional for smooth scroll enhancement.
- **Untouched:** the engine folders `ad-engine`, `context-engine`, `funnel-generator`, `monitor`, `ralph-instances`, plus `node_modules` and `public` assets (the `cd-image` asset is reused in the footer).

## 7. Animation and interaction details

- **Engine:** GSAP with ScrollTrigger. `useGSAP` + `gsap.context` for clean React mount/unmount. Optional Lenis for smooth scroll.
- **The Snap:** ScrollTrigger pin + scrub timeline cross-dissolving the ugly layer to the clean layer with staggered exits.
- **Jargon loop:** pure CSS infinite vertical loop, no JS, for reliability.
- **Hover CTA:** CSS label swap, JS only for the click loading state and the no-hover fallback.
- **Performance:** transforms and opacity only, no layout thrash. Lazy nothing critical above the fold.

## 8. Accessibility and responsiveness

- Respect `prefers-reduced-motion`: Snap becomes a hard cut, Jargon Wall pauses and shows static, no auto-motion that cannot be stopped.
- Mobile: Hall of Shame and Vs cards stack vertically. Jargon Wall stays contained. Hover CTA has a touch fallback. Full QA at desktop and phone widths.
- Keyboard: CTAs are real focusable links/buttons with visible focus states.

## 9. Copy rules

- Zero em-dashes and zero AI-writing tells in all on-page copy. This site is public-facing and is NOT under the auto-strip hook paths, so it is kept clean by hand.
- All final on-page copy runs through the `humanizer` skill before ship. Offer and CTA copy may also run through `ohneis-copywriting` for punch.
- The only popups are the parody ones in the ugly section, which are clearly jokes. No real aggressive popups on the offer (high-ticket house rule).

## 10. Verification plan

- Screenshot before and after the rehaul, compared in the real rendered page at desktop and phone widths (house rule).
- Manual scroll QA top to bottom: hero junk renders, roast annotations fire, Snap lands cleanly, Vs cards read, Hall of Shame stacks on mobile, Jargon Wall loops seamlessly, hover CTA morphs and the touch fallback works, offer CTA opens the booking link in a new tab.
- Reduced-motion pass: confirm Snap hard-cuts and Jargon Wall pauses.
- Confirm the footer CD logo scrolls to top and carries no YouTube link.

## 11. Out of scope / future

- Cal.com inline embed widget (currently a link-out to `https://cal.com/connor-enosi/funnel-strategy`).
- Analytics / pixel wiring.
- Any change to the engine folders in the repo.

## 12. Open items

- None blocking. Booking link is live and hardcoded. CD logo behavior, footer, and aesthetic are all confirmed.
