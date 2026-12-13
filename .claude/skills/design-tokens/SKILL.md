---
name: design-tokens
description: VibeLink brand system as named design tokens. Use before ANY VibeLink design work — app screens, web pages, decks, carousels, email, graphics — to get colors, type, spacing, and radius from one source instead of inventing values per task. Covers primitive/semantic/component token layers, the plan-before-pixels habit, the anti-default list, and rendering the brand board.
---

# VibeLink Design Tokens

One source of truth for what VibeLink looks like. Every other design skill in this repo pulls values from here. If a value you need is not defined here, do not invent it silently — use the nearest semantic token and flag the gap.

## The brand in one line

Royal blue + white. Archivo Expanded Black for graphic/display text. Plain, outcome-first copy. The reference implementation is https://try-vibelink.com/employers: one promise headline, repeated benefit sections, numeric proof, one CTA. Design that could belong to any SaaS company is wrong even if it is pretty.

## Token architecture: three layers

Agents reference **semantic roles**, never raw values. A brand change then propagates everywhere by editing one layer.

1. **Primitive** — raw values (the palette, the typeface, the spacing scale).
2. **Semantic** — roles: `bg`, `surface`, `text`, `text-muted`, `accent`, `accent-contrast`, `border`, `signal`.
3. **Component** — per-component values that point at semantic tokens (e.g. `button-primary-bg` → `accent`).

### Primitive tokens

| Token | Value | Notes |
|---|---|---|
| `blue/royal` | **TO CONFIRM** — sampled from logo: median `#007AFF`, gradient roughly `#0063FE` → `#0090FF` | The brand blue (bright wing of the mark). Sampled values are reference, not yet confirmed brand values; never substitute a generic Tailwind blue and call it brand. |
| `blue/navy` | **TO CONFIRM** — sampled from logo: median `#040F44`, gradient roughly `#01092E` → `#021257` | The dark wing of the mark. Candidate for dark surfaces and ink-dark; confirm before using as a surface color. |
| `white` | White (confirm pure `#FFFFFF` vs off-white) | The second brand color. The system is two-color by design. |
| `ink` | **TO CONFIRM** (wordmark is black; `blue/navy` is the candidate ink-dark) | Body text color on white. Never pure black by default; confirm the actual value from the site. |
| `font/display` | Archivo Expanded, Black (900) | Graphic and display text. Expanded width axis, not regular Archivo. |
| `font/body` | **TO CONFIRM** | Body/UI typeface. Max 2 fonts in the whole system. |

Rules that hold regardless of the pending values:

- **Max 3 core colors, max 2 fonts.** Royal blue + white already satisfies the color limit; do not add a third brand color to "make it pop." Neutrals (grays for text/borders) are derived from ink/white, not new hues.
- **60-30-10:** ~60% white/neutral field, ~30% supporting surface/ink, ~10% royal blue. Blue is the signal, not the wallpaper — except full-bleed brand graphics, where the ratio inverts (blue field, white Archivo text, nothing else).
- **4px spacing grid.** All spacing is a multiple of 4. Section rhythm on web pages is generous; when in doubt, double the padding.
- **One signal color.** Royal blue means "this is interactive / this is the point." If blue appears on non-interactive decoration everywhere, it stops signaling. See `visual-hierarchy`.

### Semantic tokens

- `bg` → white. `surface` → white or the lightest neutral tint. `text` → ink. `text-muted` → ink at reduced opacity or a mid neutral.
- `accent` → royal blue. `accent-contrast` → white (text/icons on blue).
- `border` → lightest neutral that still separates; borders over shadows for separation on light surfaces.
- Dark surfaces invert: `bg` → royal blue or ink-dark, `text` → white, `accent` stays royal blue only if contrast survives; otherwise white becomes the signal. Never mix warm and cool grays in one surface.

### Component tokens

Define per component only when a surface needs it (button, card, tab bar, input, badge). Each points at a semantic token. If two components need the same override, promote it to semantic instead of copying it.

## Plan before pixels (mandatory)

Before building any VibeLink surface, write a compact design plan and build against it:

1. **Colors:** the 4–6 named tokens this surface uses (from above, no new hexes).
2. **Type:** display and body roles, sizes, weights (max three weights: ~800 headings, 400 body, 300 captions).
3. **Layout sketch:** section/screen list in order, one line each.
4. **Principles:** 2–3 guiding rules for this surface (e.g. "one promise, three bullets, one CTA").

Then build, then critique the result against the plan. A surface that drifts from its plan gets fixed or the plan gets consciously revised — never silent drift.

## Anti-default list (never ship these by default)

These are the statistical defaults of AI-generated design. Their presence means the brand system was not applied:

- Cream background + terracotta/clay accent
- Identical rounded cards in a uniform grid as the whole layout
- All-caps eyebrow labels above every heading
- Fade-in-up animation on every element
- Purple/blue "AI gradient" washes, glowing orbs, glassmorphism for its own sake
- Generic SaaS hero: centered headline, two buttons, dashboard screenshot in a browser frame
- Stock-photo "diverse team laughing at laptop" as the main visual
- Inter/Roboto/Open Sans as an unexamined default (body font is a decision, recorded above once confirmed)

## Presenting the system: the brand board

When the token system needs to be shown (guidelines, decks, stakeholder review), render it as a 3×3 board, one panel per idea, sparse text, strong gutters, rhythm of quiet/functional/atmospheric panels — never nine equally loud panels:

1. **Logo cover** — wordmark large, minimal title, strong negative space
2. **Construction** — mark geometry / spacing logic, why it exists
3. **Digital application** — app header or browser chrome fragment
4. **Brand essence** — one short tagline, large type, quiet background
5. **Color system** — royal blue + white swatches with token names and values
6. **Typography** — Archivo Expanded Black specimen + body pairing
7. **Physical application** — poster, card, or campus collateral mockup
8. **Image direction** — campus photography treatment (real students, real clubs)
9. **System detail** — UI chips, buttons, tab bar, component strip

Board rules: text is large and sparse (brand name, one tagline, 2–5 labels, short UI chips — no paragraphs, no fake body copy). Accents repeat across panels; one accent carries the system. Mockups are identity applications, not feature demos — minimal and believable, no full fake dashboards. On marketing graphics specifically: text directly on the image, no background band, no logo mark.

## Brand assets (logo reference)

Logo files live in this skill's `assets/` folder and are the coloring reference for the whole system:

- `assets/Final_Logo_For_VibeLink.png` — the wing mark alone (1080×1080, transparent background)
- `assets/VibeLink_Refined_Trademark.png` — wing mark + "VibeLink" wordmark lockup (transparent background)

Mark anatomy: two overlapping wing shapes forming a V. The bright wing is a royal-blue gradient (sampled median `#007AFF`, roughly `#0063FE` at the base to `#0090FF` at the tip); the dark wing is a deep navy gradient (sampled median `#040F44`, roughly `#01092E` to `#021257`); a small royal-blue shape anchors the base. The wordmark is black, heavy weight, tight tracking. Sampled values were measured from the logo files on Dec 12, 2026 and are reference values until exact brand hexes are confirmed above.

Usage rules: never recolor, stretch, rotate, or add effects to the mark. Keep clear space around it of at least the height of the small base shape. On royal-blue fields use the white treatment of the system (white Archivo text, no logo mark) per the marketing-graphic rule; the full-color mark belongs on white or very light surfaces. When a surface needs the brand blue, match the bright wing, not a generic blue.

## Implementation notes

- Machine-readable tokens live beside this file: `tokens.json` and `tokens.css` in this skill's folder. Agents building UI should consume those files, not re-derive values from this prose. Compile to platform formats (Swift, Kotlin, React Native) with a token compiler such as Style Dictionary rather than hand-copying values per platform. Someone owns the compiler config; it does not sync with Figma by itself.
- In Figma, mirror the layers as variable collections: a Primitives collection plus a semantic Colors collection whose values reference primitives, with light/dark modes. Applying the variable (not the hex) is what makes theme switching instant.
- When a token value is confirmed (starting with the royal blue hex), update this file first, then propagate. This file is the record; the site and app are implementations of it.

## Pre-flight checklist

- [ ] Every color/type/spacing value traces to a named token above; no invented hexes
- [ ] Palette ≤3 core colors, fonts ≤2, weights ≤3
- [ ] Royal blue used as signal (~10%) or as full-bleed brand field — not scattered decoration
- [ ] Design plan written before building; output critiqued against it
- [ ] Nothing from the anti-default list present
- [ ] Any TO CONFIRM value used is flagged in the handoff, not silently approximated
