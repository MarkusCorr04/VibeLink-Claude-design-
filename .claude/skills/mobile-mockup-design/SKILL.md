---
name: mobile-mockup-design
description: VibeLink mobile app screen design — spacing system, tab-bar craft, common screen patterns, settings design. Use when designing, mocking up, specifying, or reviewing any VibeLink app screen or flow. For generated concept imagery of screens use imagegen-frontend-mobile; this file is the spec layer (numbers, patterns, rules) that concepts and code must obey. Values from design-tokens, arrangement from visual-hierarchy, accessibility/forms depth from ux-designer.
---

# Mobile Mockup Design (VibeLink)

The spec layer for app screens. `imagegen-frontend-mobile` produces concept pictures; this file defines the numbers and patterns those pictures — and eventual code — must follow. If a concept image violates the spacing or navigation rules here, the concept is wrong, not the rules.

## Spacing system (apply directly)

All values on the 4px grid from `design-tokens`.

| Element | Value |
|---|---|
| Screen side margins | 16px (4–16px range; 16 is the VibeLink default) |
| Title → content gap | 12–16px |
| Between cards / tabs / chips | 4–16px (8px default, 12px for large cards) |
| Between major sections | 20–32px |
| Between form inputs | 12–16px |
| Button height | 44–52px, with 12–16px vertical padding |
| Tab bar | Padding sized for tap targets and the iOS home indicator safe area |

Rules: spacing does the grouping (proximity before containers, per `visual-hierarchy`). When a screen feels cramped, increase section gaps before shrinking type. When it feels empty, the content hierarchy is wrong — fix that before adding decoration.

## Cleaner-UI rules

- Palette ≤3 core colors (royal blue + white + neutrals), fonts ≤2. See `design-tokens`.
- **Borders instead of shadows** for separation on light surfaces. Shadows, if any, are ultra-diffuse and low-opacity.
- **No decorative background shapes.** Blobs, gradient washes, and floating geometry are visual noise on a working app surface.
- More spacing for readability beats more content per screen. One primary action per screen; secondary actions demoted or behind overflow.
- Royal blue is the signal color: interactive elements and the single most important element per screen. Static content is ink on white.

## Tab bar craft

- **Inline Create action**, not a floating center button — navigation stays consistent and predictable.
- Icons and labels vertically aligned as one unit; one consistent outline icon style across all tabs (same stroke weight, same corner treatment).
- **Expanded tap targets** beyond the visible icon (accessibility minimum ~44pt). The label is part of the target.
- **Clear active state:** royal blue icon + label for the active tab; muted neutral for inactive. Active state must be identifiable without color alone (weight/fill change too) for color-vision accessibility.
- **User photo** for the profile tab instead of a generic person icon, once the user has one.
- Respect safe areas top and bottom (notch, home indicator) in every mockup — a design that ignores them is not a mockup, it is a poster.
- Dark-mode adaptation is designed, not inverted: check the tab bar and every screen in both modes before calling a mockup done.

## The seven common screens (pattern checklist)

Every flow is built from these. Check the relevant pattern before inventing a new one.

1. **Splash** — simple, brand only, under 3 seconds. No loading tips, no carousel of features.
2. **Login / signup** — split forms into small steps, social login offered, one primary action per step, errors inline (never alerts).
3. **Biometric approval** — Face ID/fingerprint prompt with a clear fallback path; explain why in one line.
4. **Home / dashboard** — prioritize key data and the next action; the first viewport answers "what's happening / what do I do." Show value upfront with real content grids, not "LEARN MORE" banners.
5. **Account / settings** — grouped logically (see settings rules below).
6. **Filters** — bottom sheet for complex filters; chips for simple ones. Applied filters visible and removable in one tap.
7. **Detail screens** (club, event, profile) — hero visual or identity block first, primary action persistent (sticky bottom CTA), supporting detail below in scannable sections.

Discovery surfaces specifically (clubs, events): curated grids that show the value upfront beat banners and empty states. A new user should see real clubs and real events immediately, not an explanation of what they could see.

## Settings design

- Group related settings under clear headers; labels plain with a short description where the consequence isn't obvious.
- Surface frequently used settings near the top; personalize defaults during onboarding so settings start correct.
- Progressive disclosure: basic before advanced; advanced behind a clearly labeled expansion.
- Search for long settings lists.
- Destructive actions (delete account, leave club) get warnings, confirmation, and visual demotion (not the primary button style). Never place a destructive action where a thumb expects the primary one.

## States every screen must spec

A mockup is not done at the happy path. Each screen specifies: loading (skeleton matching layout shape, not a generic spinner), empty (composed getting-started view with a next action), error (inline, plain language, recovery path), and offline/degraded where relevant. Motion between states defers to `transitions-dev` tokens; animate transform/opacity only.

## Responsive behavior

Design with variables, not fixed pixels: one screen adapts across device sizes via spacing/type tokens. Audit spacing with measure tools rather than eyeballing. Test the smallest supported device first — if it works there, larger screens are a spacing exercise; the reverse is a redesign.

## Implementation note

Which component kit the mockups become (React Native kits vs native iOS patterns) depends on the confirmed app stack — do not assume. Until confirmed, mockups stay stack-agnostic: tokens, spacing, and patterns above hold either way. If the app is native Swift, an iOS Human Interface Guidelines layer (navigation patterns, Dynamic Type, SF Symbols) must be added to this file; it is not covered yet.

## Anti-patterns

- Floating center tab button breaking navigation consistency; mixed icon styles/stroke weights
- Decorative background shapes, gradient washes, heavy shadows on a working surface
- "LEARN MORE" banners and explanation screens instead of showing real content
- Happy-path-only mockups: no loading/empty/error states
- Tap targets smaller than ~44pt; active tab identifiable by color alone
- Ignoring safe areas; dark mode as an afterthought inversion
- Settings as one long ungrouped list; destructive actions styled as primary

## Pre-flight checklist

- [ ] Spacing from the table above, on the 4px grid; grouping by proximity before containers
- [ ] Borders over shadows; no decorative shapes; royal blue only as signal
- [ ] Tab bar: inline create, aligned icon+label, expanded targets, active state not color-only, safe areas respected
- [ ] Screen matches its pattern from the seven; discovery shows real content, not banners
- [ ] Settings grouped, frequent items surfaced, destructive actions warned and demoted
- [ ] Loading / empty / error states specified for every screen
- [ ] Checked on smallest device and in dark mode
- [ ] Concept imagery (if any) generated via `imagegen-frontend-mobile` and verified against this spec
