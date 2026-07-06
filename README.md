# After the Fall — VS Code project

Plain HTML/CSS/JS build of the "After the Fall" site (Gotham Gazette /
post-invasion continuation concept), extracted from the design prototype so
it can be opened, edited, and version-controlled as a normal static project.

## Quick start

No build step, no dependencies, no npm install.

1. Open this folder in VS Code.
2. Install the **Live Server** extension (or any static server), right-click
   `index.html` → "Open with Live Server". Opening `index.html` directly by
   double-click also works, since everything is relative paths + CDN fonts.
3. Edit `index.html` / `css/styles.css` / `js/main.js` directly.

## Structure

```
for-vscode/
├── index.html      All markup, both languages inline (see i18n below)
├── css/
│   └── styles.css   Design tokens (CSS custom properties) + component styles
├── js/
│   └── main.js       Language toggle, nav scroll, dossier/intercept/footer interactivity
└── .gitignore
```

## About this package

This is a **hand-ported, framework-free recreation** of the interactive
prototype built earlier in the design tool. The prototype used a proprietary
component template format tied to that tool's runtime; this version is
ordinary HTML/CSS/JS with no dependency on it, so it is a normal starting
point for further development in any stack. It is **high-fidelity** — colors,
type, spacing, copy, and interactions are final; treat this as the real
front-end code, not a wireframe.

## Sections (top to bottom)

1. **Nav** — fixed header, brand mark, 4 anchor links, EN/RU toggle.
2. **Hero** (`.hero`) — full-bleed title card, giant translucent Ω glyph,
   rising ember particles, red vignette pulse, letterbox bars, scroll hint.
3. **Gazette** (`.gazette`) — light "newspaper" front page on cream paper,
   3-column grid (photo+lead story / Wayne transcript / dispatches), with a
   CSS-drawn Darkseid silhouette (glowing red eyes) standing in for the
   "recovered photo."
4. **Chronicle** (`.chronicle`) — vertical timeline, 6 entries (numbered
   01–05 + "NOW"), rail + diamond markers, drifting background glows.
5. **Dossiers** (`.dossiers`) — 7 clickable character-file cards; click
   toggles `.is-open` to reveal a "field note."
6. **Intercepts** (`.intercepts`) — 3 classified-message cards; a DECRYPT
   button reveals plaintext over redacted/censored placeholder text.
7. **Flash / last option** (`.flash`) — full-bleed closing statement with
   speed-line background animation and letterbox bars.
8. **Footer** — disclaimer, "Join the Watch" button that swaps to a
   confirmation message.
9. **Grain overlay** — fixed full-viewport film-grain texture over everything.

## Interactivity (js/main.js)

- **Language toggle**: every bilingual node carries `data-i18n="en"` or
  `data-i18n="ru"`. `applyLang()` sets `inline style.display` per node (not a
  CSS attribute selector) so it works regardless of the element's natural
  display type. Default language is `en` — change `DEFAULT_LANG` at the top
  of `main.js` to flip it.
- **Nav / in-page links**: any element with `data-scroll-to="<section id>"`
  smooth-scrolls to that section, offset by the fixed nav height (56px).
- **Dossier cards**: `.dossier-card` toggles `.is-open` on click/Enter/Space;
  CSS shows/hides `.dossier-card__note`.
- **Intercepts**: `.intercept__decrypt-btn` adds `.is-decrypted` to the
  parent `.intercept` (one-way — no re-hide control, matching the original).
- **Footer**: `.footer__join-btn` adds `.is-joined` to `.footer`, which swaps
  the button for a confirmation message via CSS.

There is no client-side router and no build tool — everything is one page,
one stylesheet, one script.

## Design tokens (css/styles.css `:root`)

Colors:
- Backgrounds: `--bg-void #05060a`, `--bg-deep #0a0c12`, `--bg-black #04050a`,
  `--bg-card #0d1017`, `--bg-card-alt #080a0f`
- Gazette paper: `--paper #e7e0cf`, ink `--paper-ink #191510`, soft ink
  `--paper-ink-soft #3a3426`, muted `--paper-muted #5b543f`, rule
  `--paper-rule #a99f85`, red `--paper-red #8a1a19`
- Accent red: `--red #b1201f`, bright `--red-bright #ff2f23`, glow
  `--red-glow #c0261c`
- Accent gold: `--gold #c9a24b`, bright `--gold-bright #e8c25c`
- Text on dark: `--text-head #e7e0cf` → `--text-dimmer #3a414d` (5-step scale)
- Borders on dark: `--border-1 #1b2029` → `--border-4 #3a414d`
- Embers: `--ember-1/2/3` (#e06a3a, #d3542c, #c94a26)

Type:
- `--font-display`: Oswald (400–700) — all headings, uppercase, tracked out
- `--font-serif`: Old Standard TT — gazette body copy + headline
- `--font-logo`: Pirata One — masthead logotype only
- `--font-mono`: IBM Plex Mono (400–600) — all labels/eyebrows/UI chrome

All four are loaded via Google Fonts `<link>` tags in `index.html`'s `<head>`.

Spacing: sections run 96–120px top padding / 84–110px bottom; content
containers cap at 880px (copy-heavy), 1180px (gazette), or 1240px (grids).

## Assets

None external — every visual (Darksied silhouette, embers, speed lines,
scanline, grain) is drawn with CSS gradients, `clip-path`, and `box-shadow`,
no image files. Fonts load from Google Fonts at runtime.

## Not included

The earlier prototype briefly had an animated "Recovered Footage" scene
carousel (Superman, Batman, Aquaman, Wonder Woman, Flash) — it was removed
at the user's request before this handoff and is intentionally absent here.

## Extending

- To add a new bilingual section, follow the `data-i18n="en"` /
  `data-i18n="ru"` pattern used throughout — no JS changes needed, the
  existing `applyLang()` picks up any new tagged element automatically.
- To add a third language, add a matching `data-i18n="xx"` block per element
  and extend the toggle button logic in `main.js`.
- The letterbox bars and grain overlay were tweakable on/off toggles in the
  original design tool; here they're just always-on markup/CSS. To make them
  optional again, wrap them in a body class (e.g. `.no-grain .grain-overlay
  { display:none }`) and flip the class from a small settings object at the
  top of `main.js`.
