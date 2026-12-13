---
name: visual-hierarchy
description: Universal readability rules for any VibeLink layout — app screen, web page, slide, carousel, email. Use whenever arranging elements on a surface, reviewing a design for clarity, or deciding what the eye should hit first, second, third. The foundation skill every other VibeLink design skill references; pair with design-tokens for values.
---

# Visual Hierarchy (VibeLink)

The rules that make a layout instantly readable. Values (colors, type, spacing) come from `design-tokens`; this file governs how they are arranged. The benchmark is try-vibelink.com/employers — it works because the hierarchy never makes the reader guess.

## Core principle: clarity over cleverness

Meta's Tribe v2 neuromarketing model (trained on 500+ hours of fMRI data) found viral creative produced *less* brain activity than flops. Effective design makes the brain do less work. Every layout decision is judged by one question: does this reduce or increase the effort to understand? Decoration that adds effort is deleted, however good it looks in isolation.

One-line version: **design like your users are drunk.** If a tired student scrolling one-handed at 1am cannot parse it in three seconds, it is not done.

## The five hierarchy levers

Pull these in order. Most broken layouts need lever 1 or 4, not more decoration.

1. **Size.** Headlines ~2× body text. Make one thing very large and the rest small; avoid a field of mid-sized elements all competing. If everything is emphasized, nothing is.
2. **Color.** One accent (royal blue), used only where the eye should land: the CTA, the key number, the active state. Everything else is neutral "ink and paper." See one-signal-color below.
3. **Contrast.** Bigger difference = stronger signal. Contrast is a budget: spend it on the primary message and action, keep secondary elements quiet. Check text contrast for accessibility, not just aesthetics (see `ux-designer` for WCAG specifics).
4. **Whitespace.** The most underrated tool. Double the padding before adding a divider, border, or background. Whitespace groups related things and separates unrelated ones more cleanly than boxes do. Sections that feel cramped are almost never a content problem; they are a spacing problem.
5. **Typography weight.** Max three weights: ~800 headings, 400 body, 300 captions. Weight contrast does hierarchy work that color then doesn't have to. Tighten letter-spacing and line-height on large display text; loosen line-height (~1.6) on body text.

## The seven layout basics

Balance, contrast, alignment, repetition, proximity, hierarchy, white space. Two deserve emphasis for VibeLink:

- **Repetition is the system.** The benchmark page repeats one section anatomy three times (benefit headline → sentence → 3 bullets → visual). Repetition reads as confidence and lets users scan by pattern. Vary content, not structure, unless the content genuinely changes kind.
- **Proximity beats containers.** Related elements sit close; unrelated elements get space. Reach for a card/border only when spacing alone cannot group — cards everywhere is an AI tell, and nested cards are worse.

## First-3-seconds readability

From analysis of 112 reels over 1M views, the opening frame decides everything. Translated to any surface:

- **Immediate focal point.** One element wins the first glance (headline, number, face, motion). Two competing focal points = zero.
- **Pain or identity hook.** The first line names the reader's situation or desire, not the product's features. "Find your next intern through student clubs" beats "The campus engagement platform."
- **Direct "you" language.** Second person, outcome-first, no jargon. Every section answers "what do I get" before "how it works."
- **Readable text, never covered.** High contrast, large enough at arm's length, and never hidden under platform UI (notch, tab bar, caption zone, slide footer). If the key line sits where chrome overlays it, move the line.

## One signal color

If users cannot tell what to tap or read first, the fix is subtraction: assign royal blue exclusively to interactive/primary elements and make everything else read as static. Then audit: every blue element should be tappable or be the single most important number/word on the surface. Blue decoration that looks tappable but isn't trains users to ignore the signal.

Caveat: poster-style layouts (one huge element, everything else tiny) are a hierarchy device for heroes and covers, not a full product aesthetic — they hurt readability and scalability in dense UI. Use the device, don't live in it.

## Scan order discipline

- Decide the intended order explicitly: 1st (promise), 2nd (proof or supporting detail), 3rd (action). Then check the layout actually produces that order — size, position, and color must agree. When they disagree, the eye follows color and size, not your intention.
- One primary action per surface/section. Secondary actions are visually demoted (text link, ghost style) or removed. Two equal CTAs is a hierarchy failure, not a choice architecture.
- Numbers are hierarchy anchors. A big sourced stat (94%, 3.5/5) outranks a paragraph of claims. Put proof where the eye lands second, right after the promise it supports.
- Alignment is invisible when right and glaring when wrong. Shared edges and baselines across a section; optical adjustments (1–2px) where math-centering looks off, especially icons next to text.

## Anti-patterns

- Mid-sized everything: no clear winner, eye wanders, message lost
- Accent color sprayed across icons, badges, links, and decorations until it signals nothing
- Hierarchy by decoration: gradients, shadows, and badges substituting for size/space decisions
- Centered everything, symmetrical everything, three equal columns as the default feature row
- Tiny gray text carrying important information (captions are for captions)
- Competing CTAs, or a CTA styled weaker than the content around it
- Cleverness that requires a second read to decode the first message

## Pre-flight checklist

- [ ] One focal point wins the first glance; scan order 1-2-3 is explicit and produced by size/position/color agreeing
- [ ] Headline ~2× body; max three type weights; display tracking tightened
- [ ] Royal blue only on interactive/primary elements; everything else neutral
- [ ] Whitespace doubled before any border/card/divider was added; proximity groups before containers do
- [ ] First line is a pain/identity hook in "you" language; key text never under platform UI
- [ ] One primary action, visually dominant; proof (numbers) placed where the eye lands second
- [ ] Passes the drunk test: parseable in 3 seconds, one-handed, tired
