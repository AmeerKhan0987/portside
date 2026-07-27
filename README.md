# Portside — marketing site (Digital Heroes Web Development, Task A)

A 4-page marketing site for **Portside**, a fictional B2B platform giving ocean
freight forwarders one system for carrier booking, container tracking, and
customs document generation. Built with plain HTML/CSS/JS — no page builder,
no framework.

## Pages

- `index.html` — home
- `product.html` — product detail, walked through the four stages of a shipment
- `pricing.html` — three plans + FAQ
- `contact.html` — contact form + info

## Architecture

Shared `css/styles.css` and `js/main.js` power all four pages; each page repeats
the same header/footer markup (no build step, so no includes — a content team
extending this would add a 5th `.html` file, copy the header/footer block, and
write the `<main>`). Component classes follow a light BEM convention
(`.feature-card__stamp`, `.route__marker`) specifically so element selectors and
class selectors never fight for specificity in the same rule.

**Signature element:** the "route line" (`.route`) — a dotted line between two
ports with waypoint markers for Booked / In Transit / Customs / Delivered. It's
static markup (decorative, `aria-hidden="true"`, with a CSS `@keyframes pulse`
on the active marker that respects `prefers-reduced-motion`), reused at three
sizes: full in the home hero, mid-size on the product page header, and as the
pricing page's tier divider.

## Accessibility

- Skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `footer`)
- Full heading hierarchy per page (single `h1`, nested `h2`/`h3`)
- Keyboard-operable mobile nav toggle (`aria-expanded`, `aria-controls`)
- FAQ accordion built as real `<button aria-expanded>` + `<div hidden>` —
  works with JS disabled (all answers simply stay visible) and is keyboard-
  operable with it enabled
- All form inputs have associated `<label>`s; required fields use native
  `required` + `reportValidity()`
- Visible focus ring on every interactive element (`:focus-visible`, never
  suppressed)
- Text/background pairs were chosen for contrast: navy `#0E1B2E` on paper
  `#ECE7D8`/`#F6F4EC` and paper on navy both clear AA; the two accent colors
  (`#C1592B` rust, `#2B6E63` teal) are only used for large text, icons, or
  against navy/paper — never as small text on paper at low contrast

## Structured data & meta

Every page has a unique `<title>`, meta description, canonical URL, and
Open Graph/Twitter tags. `Organization` JSON-LD is on all four pages;
`Service` JSON-LD (with an `OfferCatalog` referencing the three plans) is on
`product.html`; `FAQPage` JSON-LD is on `pricing.html`, matching the visible
FAQ content word-for-word (required for it to be eligible for rich results).

## Performance approach

- No raster images — the wordmark and route markers are CSS/inline SVG-style
  shapes, so there's no LCP image to optimize or lazy-load
- Fonts load via `preconnect` + a single Google Fonts request with
  `display=swap`, and only the weights actually used (2 display, 3 body, 2 mono)
- `js/main.js` is one small file loaded with `defer`, and does nothing on
  first paint — nav toggle, FAQ accordion, and form handling are all
  event-driven, so there's no long task blocking the main thread at load
- No web fonts or JS block rendering of the hero, so LCP should be the hero
  headline text itself, not an asset

**I could not run Lighthouse or PageSpeed Insights from this environment** — I
don't have live browser/network access here. What the task needs before you
submit:

1. Deploy the site (see below)
2. Run Lighthouse in Chrome DevTools (mobile, throttled) **and**
   pagespeed.web.dev against the live URL
3. Screenshot both and include them in your submission folder
4. If either flags something specific (a font swap layout shift, an image you
   add later, etc.), that's a real, fixable finding — don't just re-run until
   it's green

## Deploying

Easiest free options, any of these work:

- **Netlify Drop** — drag the `portside/` folder onto app.netlify.com/drop
- **Vercel** — `vercel deploy` from inside the folder (static site, no config needed)
- **GitHub Pages** — push to a repo, enable Pages on the `main` branch root

After deploying, replace the placeholder canonical/OG URLs
(`https://www.portside-freight.com/...`) in all four `<head>`s with your real
deployed URL — search-and-replace `www.portside-freight.com` for your domain.

## Assumptions made

- The contact form has no backend (out of scope for a static marketing site
  task); it validates client-side and shows a confirmation message rather than
  actually sending anywhere. This is called out directly on the page itself.
- Pricing is shown without real numbers ("$—") since no pricing was specified
  in the brief and inventing specific dollar figures would misrepresent a real
  offer — the tier *structure* (limits, features, seats) is fully worked out.
- Company logos in the "Trusted by" strip are text, not real client logos,
  since Portside and its customers are fictional.

## Where I used AI

I used Claude to draft the full HTML/CSS/JS from a design brief I set for
myself (palette, type pairing, and the route-line signature element), then
went back through and tightened the copy voice, cut a "How it works" section
that was redundant with the product page, fixed the FAQ markup to work
without JavaScript, and rewrote the performance section of this README after
double-checking exactly what could and couldn't be verified without a live
deploy.
