# VibeLink Claude Design

The design system and skill library for VibeLink, built for Claude (and any agent that reads `.claude/skills/`). Point Claude at this repo and it picks up the skills automatically: brand tokens, hierarchy rules, surface recipes for web, mobile, decks, carousels, and email, plus specialist skills for UX, motion, and store assets.

Benchmark: https://try-vibelink.com/employers — royal blue + white, Archivo Expanded Black display type, one promise, repeated benefit sections, numeric proof, single CTA.

## How the skills fit together

Selection is layered so exactly one surface recipe drives a task and nothing contradicts:

1. **Foundation (always apply):** `design-tokens`, `visual-hierarchy`
2. **One surface file per task:** `web-landing-design`, `mobile-mockup-design`, `slide-deck-design`, `carousel-layout-design`, `email-design`
3. **Process:** `design-reference-research` (gather taste before designing; no recycling)
4. **Engine:** `design-taste-frontend` (craft rules with premium / minimal-editorial / high-motion presets and a redesign audit checklist)
5. **Specialists (narrow triggers):** `ux-designer` (accessibility, forms, onboarding), `transitions-dev` (production CSS motion), `app-store-screenshots`, `imagegen-frontend-mobile` (mobile concept imagery), `image-to-code` (image-first web builds), `canvas-design` (poster/static art)

## Skill roster (15)

| Skill | Job |
|---|---|
| `design-tokens` | VibeLink brand system as named tokens: colors, type, spacing, logo reference |
| `visual-hierarchy` | Clarity-over-cleverness hierarchy rules, first-3-seconds readability |
| `web-landing-design` | Employers-page anatomy as a template for employer/student/career-services pages |
| `mobile-mockup-design` | Spacing system, tab-bar craft, common screens, settings patterns |
| `slide-deck-design` | 10-slide proof-first deck structure and writing rules, Slidev/Marp tooling |
| `carousel-layout-design` | Carousel layout mechanics, opener-as-scroll-stopper |
| `email-design` | Figma-slice email workflow, one-CTA rule |
| `design-reference-research` | Gathering references before designing, no-recycling guardrail |
| `design-taste-frontend` | Anti-generic frontend craft, presets, redesign audit |
| `ux-designer` | Accessibility (WCAG), forms, navigation, onboarding, i18n |
| `transitions-dev` | Production CSS transitions with motion tokens |
| `app-store-screenshots` | App Store / Google Play screenshot generation |
| `imagegen-frontend-mobile` | Mobile screen concept imagery |
| `image-to-code` | Image-first web workflow: generate, analyze, implement |
| `canvas-design` | Static poster/PDF visual art |

## Brand assets and tokens

- Machine-readable tokens: `.claude/skills/design-tokens/tokens.json` and `tokens.css`
- Logo files: `.claude/skills/design-tokens/assets/` (`Final_Logo_For_VibeLink.png`, `VibeLink_Refined_Trademark.png`)
- Sampled logo colors (reference until exact brand values are confirmed): bright wing median `#007AFF` (gradient roughly `#0063FE` to `#0090FF`), navy wing median `#040F44`

Values marked TO CONFIRM in `design-tokens` are placeholders by decision, not oversights. Confirm them there first, then propagate.

## Deferred

- `figma-workflow` — build only if agents mock up in Figma rather than code
- `component-system` — build only after the app/website stack is confirmed

## Provenance

Cleaned up Dec 12, 2026 from 18 upstream-installed skills (8 overlapping taste variants, none VibeLink-specific) to the 15 above. `skills-lock.json` tracks which skills are upstream-installed, locally owned, or locally modified.
