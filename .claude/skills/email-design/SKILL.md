---
name: email-design
description: VibeLink email design for marketing sends and outreach — Figma-slice workflow with its accessibility/spam fence, joke-first-then-product structure, one-CTA rule, message match. Use when designing, building, or reviewing any VibeLink email (employer/career-services outreach, student sends, announcements). Values from design-tokens, arrangement from visual-hierarchy.
---

# Email Design (VibeLink)

Email is an outreach channel first and a design surface second. The design exists to get one action taken by a busy person reading on a phone. Everything below serves that.

## Structure: joke first, then product

The strongest pattern in the research: lead with personality, land the product second.

1. **Hook with a human moment.** A playful banner, a specific observation, a line only VibeLink would write. Example pattern: a fake "Severe Weather Warning" banner joking that the weather is too good and productivity is banned — the joke earns the scroll, then the product section lands with proof and a clear CTA.
2. **Brand-native graphics.** Swap generic icons and stock imagery for graphics that belong to VibeLink: royal blue/white, Archivo display type, real campus/club imagery. If the email could be rebranded by swapping a logo, it isn't designed yet.
3. **Product section with proof.** What it is, one specific proof point (number, named club, employer outcome), then the CTA. Proof before ask, always.
4. **One CTA.** One primary action, styled unmistakably (royal blue, the signal color), repeated only if the email is long. Secondary links are text, demoted. Two competing buttons is a design failure.
5. **Value before ask.** Never lead with "buy my thing" / "book a demo" before giving something: an insight, a stat, a useful list, a genuine observation about their club/company. The ask is earned by the value above it.

Tone guardrails: punchy, not corny. Playful is allowed; cheesy is not. Employer and career-services emails dial personality down and specificity up — the joke becomes a sharp observation, the proof becomes NACE-grade numbers.

## Message match

The email must deliver the promise that earned the open. Subject line, preview text, headline, and CTA tell one story. A subject line that promises a stat and a body that pitches a demo is bait, and it trains recipients to ignore the next send. Specific subject lines beat clever ones when they conflict.

## Build workflow: Figma-slice, with a fence

Designing in Figma and exporting slices as images skips cross-client HTML wrestling entirely — no table layouts, no Outlook quirks, pixel-identical everywhere. It is the fastest path to a designed send. It also has real costs, so it is fenced:

**Sliced images are acceptable when:**
- Visual marketing sends (announcements, event recaps, brand moments) where design is the point
- The audience is opted-in and engaged (students, existing contacts)
- Every image carries meaningful alt text, and the email still makes sense with images off (headline, proof, and CTA readable as text or alt)

**Use real HTML/text when:**
- Cold or warm outreach that must feel personal (employer, career-services, club-leader outreach) — image-only email reads as bulk marketing and kills reply rates
- The email asks for a reply rather than a click
- Deliverability matters most: image-heavy emails trip spam filters, especially from a young domain. Text-forward sends protect sender reputation

Hybrid default for marketing sends: real text for headline/proof/CTA, designed image sections between them. You keep the look, the accessibility, and most of the deliverability.

Accessibility fence, always: alt text on every image, contrast checked (royal blue on white and white on royal blue both verified, not assumed), type large enough to read without zoom on a phone, tap targets ≥44px. An email a screen reader reads as silence is not finished.

## Layout rules

- **Mobile first.** Single column, designed at phone width, expanded only if needed. Most opens are mobile; desktop is the enhancement.
- Hierarchy per `visual-hierarchy`: one focal point (hook or headline), proof where the eye lands second, CTA unmistakable. Whitespace between sections; borders over shadows.
- Tokens from `design-tokens`: royal blue as signal, white field, Archivo for display lines, body type quiet and legible. No invented colors for "email pop."
- Length discipline: if the email needs scrolling past two screens to reach the CTA, cut content, not type size. The CTA should be reachable without hunting.
- Footer done properly: who this is from, why they're receiving it, unsubscribe that actually works, physical address where required. Trust details are design details.

## Outreach-specific rules

- Personalization is content, not mail-merge tokens: one specific, true observation about their club/company/school in the first two lines.
- Plain-text-feeling design: minimal header, no giant hero image, signature like a person. The goal is a reply, and replies go to people, not campaigns.
- One ask per email, small enough to say yes to (15 minutes, one intro, one look). Stacked asks get none.
- Follow-ups add new value each time (new stat, new club, new angle); "just bumping this" with design polish is still just bumping.

## Anti-patterns

- Image-only cold outreach; sliced design where a personal email was needed
- Subject/headline/CTA telling three different stories (message mismatch)
- Two competing CTAs, or CTA styled weaker than surrounding content
- Generic icons/stock imagery; design that survives a logo swap unchanged
- Leading with the ask before any value; vague proof ("students love us")
- Missing alt text; contrast assumed; type that needs zoom on mobile
- Broken or hidden unsubscribe; no sender identity in the footer

## Pre-flight checklist

- [ ] Hook earns the scroll; product section carries specific proof; value before ask
- [ ] One primary CTA, royal blue signal, reachable without hunting; subject/preview/headline/CTA match
- [ ] Build method fenced correctly: slices only for visual marketing sends, real HTML/text for outreach
- [ ] Alt text on every image; email makes sense with images off; contrast verified
- [ ] Mobile-first single column; tap targets ≥44px; type readable without zoom
- [ ] Tokens applied; brand-native graphics; no generic icon/stock filler
- [ ] Footer: sender identity, reason for receiving, working unsubscribe
- [ ] Outreach sends: specific personal observation up top, one small ask, reply-friendly design
