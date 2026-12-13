---
name: carousel-layout-design
description: Instagram carousel and slideshow layout mechanics for VibeLink — opener hierarchy, hook variations, slide anatomy, native text styling. Use when designing, scripting, or reviewing any VibeLink carousel/slideshow post. Layout mechanics only; clone-and-rebrand workflows are explicitly fenced out by the no-recycling rule. Values from design-tokens, arrangement from visual-hierarchy, reference gathering from design-reference-research.
---

# Carousel Layout Design (VibeLink)

Layout mechanics for carousels that stop the scroll and earn the swipe. This file encodes *how* slides are built, never *whose* post to copy.

## The fence (read first)

The proven growth workflow in this space is clone-and-rebrand: find a winning carousel, recreate it with your branding, post at volume. **That workflow is not VibeLink practice.** Standing rules override it:

- **Never recycle existing content** — ours or anyone else's. Every post is original.
- **Frame as what clubs actually do** — evergreen and aspirational, never a "go sign up now" pitch.
- References (via `design-reference-research`) may teach layout mechanics: opener placement, type scale, pacing. They may not supply the hook, the script, or the format identity.

What survives from the volume playbooks is mechanics and iteration discipline, applied to original content.

## Slide anatomy

- **Slide 1 is the hook, alone.** One promise, curiosity gap, or identity call-out. Nothing else competes. If slide 1 needs slide 2 to make sense, slide 1 failed.
- **The opener line on each slide is the scroll-stopper.** First line carries the attention; supporting detail follows smaller. Storytelling lives in the caption, not crammed onto slides.
- **One idea per slide.** A slide with two ideas gets swiped past for both. Split or cut.
- **Middle slides escalate.** Each swipe pays off the previous slide and opens the next loop: reveal, twist, example, proof. Flat middles kill completion rate.
- **Final slide closes the loop.** Payoff, summary line, or a question that invites comments. A CTA only if it serves the content (save this, send to your club president) — never a signup pitch bolted onto an evergreen post.
- **Slide count serves the idea.** Typically 5–8. Padding to hit a number and truncating to fit one are both failures.

## Hook discipline

- **Generate five hook variations** for slide 1 before choosing. Vary the angle, not just wording: identity ("POV: your club actually shows up"), number ("3 clubs doing what yours won't"), tension ("Your GPA isn't getting you hired"), question, confession. Pick the one with the strongest first-3-seconds pull (see `visual-hierarchy`).
- **Hook/body/CTA structure** underneath every post, even when invisible: hook earns the swipe, body delivers escalating value, close earns the save/share/comment.
- Pain or identity in the first line; direct "you" language; readable at arm's length in a moving feed. Test: shrink the slide to thumbnail size — if the opener isn't legible and intriguing, it isn't a hook yet.

## Layout mechanics

- **Type scale:** opener line dominant (Archivo Expanded Black for graphic text per `design-tokens`), support text clearly subordinate, max three weights. Normal case, not all caps, unless the design system for the series says otherwise.
- **Text directly on the image** for brand graphics: royal blue field or photo, white Archivo text, no background band, no logo mark. Two-color discipline holds on slides.
- **Safe zones:** keep key text clear of platform UI — profile header top, caption/action rail bottom and right. Design in the safe area or lose the opener to chrome.
- **Consistent series system:** same margins, type scale, and opener position across a series so the feed reads as one publication. Vary content and imagery, not the grid.
- **Imagery:** real campus/club photography over stock; faces and action over empty rooms. One strong image per slide beats collages. Image treatment consistent across the set (same grade/crop logic).
- **Whitespace is pacing.** A quiet slide between dense ones resets attention. Every slide at maximum density reads as noise.

## Native text styling

Edits finished on-platform so captions and text match native styles outperform computer-styled text that looks imported. Practical rules:

- Match the platform's native caption/text rendering where the format allows; avoid obviously foreign fonts and effects in overlays.
- Captions punchy, not corny: direct and sharp, never cheesy. The caption carries the story the slides tease.
- On-screen text instantly readable, high contrast, never covered by UI (first-3-seconds audit from `visual-hierarchy`).

## Iteration discipline (the part of the volume playbook worth keeping)

- Batch-produce a week's carousels in one sitting against the series system; consistency compounds.
- Feed results into next week: which openers earned swipes, which middles lost people, which closes earned saves. Saves and shares outrank likes as the signal.
- Analyze references and your own posts in batch for patterns (opener structures, pacing, slide counts) — mechanics only, per the fence.
- Retire formats that stop working instead of recycling them harder. A format's second life is a new angle on original content, not a repost.

## Anti-patterns

- Clone-and-rebrand of a competitor's or creator's carousel (fence violation)
- Slide 1 that is a title card ("5 Tips for Clubs") instead of a hook
- Opener buried under supporting text; storytelling crammed onto slides instead of the caption
- Two ideas per slide; flat middle; final slide that just stops
- Signup-pitch CTA on evergreen content; recycled posts or formats
- Key text under platform UI; illegible at thumbnail size
- All-caps walls, background bands behind text, logo marks on brand graphics
- Computer-styled overlay text that reads as imported advertising

## Pre-flight checklist

- [ ] Original content and format; no recycled hooks, scripts, or layouts (fence respected)
- [ ] Slide 1 hook chosen from five variations; legible and intriguing at thumbnail size
- [ ] Opener line dominant on every slide; one idea per slide; story in the caption
- [ ] Middle escalates; final slide closes the loop; CTA serves content, never a signup pitch
- [ ] Tokens applied: royal blue/white, Archivo Expanded Black, text on image, no band, no logo mark
- [ ] Safe zones respected; series grid consistent; real campus imagery
- [ ] Native-feeling text/caption styling; caption punchy, not corny
- [ ] Results from last batch reviewed; saves/shares treated as the signal
