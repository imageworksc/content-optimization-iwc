# Website Content Writing Services — ImageWorks Creative

Content optimization / content writing service page for ImageWorks Creative.
Staging (GitHub Pages): https://imageworksc.github.io/content-optimization-iwc/

The copy is the Dec 2 draft (`iwc-content-optimization dec2.html`), word for
word, in the same nine sections. Only the design changed: it is rebuilt on the
system of the latest IWC pages:

- **Custom Web Design** — tokens, the hero washes and sheen, the 2px corner,
  the closing CTA band with its dot field
- **Try Before You Buy** — titles with a green second half, the blue tint
  `#e8f2fd`, the numbered process line, the proof ring
- **We Make Websites Better** — the deep band, and the Drupal-safe build
  (`co-` prefix, `:where()` scope, px sizes)

## Structure

```
index.html        Page markup (no inline styles or scripts)
css/styles.css    Every rule on the page
js/script.js      Scroll reveals, the process numbers lighting up, accordion scroll
fonts/            Plus Jakarta Sans (latin subset, variable) — no external requests
```

The process steps and the FAQ are native `<details>` accordions; they work
without a script (the script only keeps an opened item in view). Without
JavaScript, or with reduced motion on, everything simply shows.

## Running inside Drupal

- Paste only `<main id="co-main">` plus the `styles.css` and `script.js` links.
- Everything of ours is prefixed `co-` (classes, custom properties,
  keyframes), so the theme's `.btn`, `.lead`, `.wrap`, `--navy`… can't reach it.
- Element rules are scoped with `:where(.co-scope)`: no added specificity, and
  they never touch the site's header and footer.
- Sizes are in px (the theme sets `html { font-size: 10px }`).
- Above 2200px the page scales up with `zoom` for QHD, 4K and 5K.

Bump the `?v=` on `styles.css` and `script.js` together whenever either changes.

## Before this goes live

- [ ] **Link Building** pillar points to `#co-main` (as the draft had `#top`):
      needs its real route.
- [ ] Canonical URL, `og:url` and `og:image` (1200×630) — not set until the
      production route is confirmed.
- [ ] JSON-LD (`Organization` → `WebPage` → `Service`, plus `FAQPage`) once the
      canonical URL exists.
- [ ] All "Get a Quote" / "Request a Free Writing Sample" calls go to
      `/start-a-project`, as in the draft; swap the sample calls if there is a
      dedicated form.
