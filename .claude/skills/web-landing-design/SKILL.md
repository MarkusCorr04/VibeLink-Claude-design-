---
name: web-landing-design
description: VibeLink marketing page recipe for try-vibelink.com — employer, student, and career-services pages. Use when designing, writing, or reviewing any VibeLink landing/marketing page or section. Encodes the employers-page benchmark anatomy (one promise, 3-bullet benefit sections, numeric proof, single repeated CTA) plus the sections the benchmark lacks. Values from design-tokens, arrangement from visual-hierarchy, generic craft from design-taste-frontend.
---

# Web Landing Design (VibeLink)

The page recipe. `design-taste-frontend` is the generic craft engine; this file is the VibeLink-specific structure it must follow. When the two conflict on structure, this file wins; on craft details, the engine wins.

## The benchmark anatomy (reference implementation)

https://try-vibelink.com/employers already follows the strongest landing pattern in the research. Reproduce its anatomy; do not improvise a new one per page.

1. **Hero — one promise.** Outcome headline with one italic emphasis phrase ("Find *your next intern* through student clubs."), one supporting sentence, no competing elements. The headline names the reader's outcome, not the product category.
2. **Benefit sections — repeated anatomy.** Three sections, identical structure: short benefit headline ("Spot standout talent," "Reach students directly," "Measure real engagement") → one explanatory sentence → **exactly 3 bullets** → visual (stock footage/photo). Repetition is the system: same layout, same rhythm, three times. Each section answers "what do I get" before "how it works."
3. **Proof blocks — numeric and sourced.** Big-number stat blocks with a source line: 94% of employers rate teamwork as very or extremely important (NACE Job Outlook 2025); 3.5/5 influence for a leadership position vs 2.9 for a high GPA (NACE Job Outlook 2026). Proof is a number, a source, and a direct tie to the pitch — never a vague testimonial.
4. **Single CTA, repeated at the close.** One action ("Book a Demo"), introduced after a plain closing line ("Start posting jobs and seeing which clubs to partner with **for free today**"). One action, no menu of options.
5. **Copy style.** Plain, outcome-first, second person, no jargon. Lines under ~80 characters. If a sentence needs a comma splice to survive, split it.

## Why this anatomy works (the rules underneath)

- **Simplicity converts.** Simple pages beat complex ones because complexity confuses. Proven structure: headline → subheadline → content → submit. Keep sections to a visual or 3 bullets, nothing more.
- **Message match.** The page must deliver the exact promise that brought the visitor (ad, outreach email, LinkedIn post). A hero that re-pitches a different benefit than the click promised kills conversion before scroll.
- **One primary CTA, repeated.** Same action in hero, after proof, and at close. Secondary actions are demoted to text links or removed. Competing CTAs are the most common landing-page failure.
- **Specific proof over vague claims.** Named source + numeric result. Institutional stats (NACE) and named people with roles both work; "loved by recruiters everywhere" does not.
- **Mobile is the design, not an afterthought.** Most traffic is a phone. Design the mobile stack first (single column, thumb-reachable CTA, readable type without zoom), then expand. A desktop layout that merely "also works" on mobile is backwards.

## Full section order (when a page must carry more weight)

The benchmark runs a compressed order (hero → benefits → proof → CTA). When a page needs more — new audience, colder traffic, more objections — expand to:

**Hero → pain points → transformation → social proof → key benefits → pricing (if applicable) → FAQ → repeat CTA**

- **Pain points:** name the reader's current frustration in their words (can't find clubs, can't reach students, can't prove engagement). Two or three, specific, no melodrama.
- **Transformation:** the after-state, shown not described — product visual, before/after, the workflow in one glance.
- **FAQ:** answer the objections that actually block the CTA (cost, effort, approval, timeline). An FAQ that dodges the hard question reads as evasion.
- Do not add sections to fill space. Every section either moves the reader toward the CTA or gets cut.

## Audience variants

Same anatomy, different promise/proof/CTA. Never write one page and swap nouns.

- **Employers** (benchmark): promise = hire through clubs; proof = NACE stats + club/student scores; CTA = Book a Demo. Tone: professional, ROI-aware, zero campus slang.
- **Students:** promise = find your people / your club; proof = real clubs, real events, member stories; CTA = get the app / explore clubs. Tone: peer-level, evergreen, framed as what clubs actually do — never a "go sign up now" pitch. Interview content and club stories are the proof layer here.
- **Career services:** promise = visibility into student involvement and outcomes; proof = engagement data, employer demand (NACE), reporting; CTA = Book a Demo / talk to us. Tone: institutional, outcomes-and-assessment language, respect for their existing systems.

## Process order

1. **Strategy:** audience, the one promise, conversion goal, top objections, message-match source.
2. **Structure:** section list from the anatomy above; cut anything that doesn't serve the CTA.
3. **Layout priorities:** CTA placement, hierarchy (see `visual-hierarchy`), scroll depth, mobile stack.
4. **Beauty:** tokens from `design-tokens` — royal blue as signal, Archivo display type, real campus photography over stock where possible.
5. **Invisible killers:** page speed, mobile responsiveness, form simplification (every field costs conversions), analytics on the CTA. Conversion comes from removing friction, not adding creativity.

## Anti-patterns

- Generic headline ("The future of campus engagement") instead of an outcome promise
- Two or more competing primary CTAs; CTA styled weaker than surrounding content
- Feature sections with 5+ bullets, or benefit headlines that name features instead of outcomes
- Vague testimonials, unsourced stats, logo walls with no context
- Ad/outreach promise that the hero doesn't repeat (message mismatch)
- Complex forms before value is established; asking for everything up front
- Desktop-first layout with mobile as a squeezed afterthought
- Stock-photo hero that could belong to any company (see anti-default list in `design-tokens`)

## Pre-flight checklist

- [ ] Hero: one outcome promise, one supporting sentence, one CTA; message matches the traffic source
- [ ] Benefit sections repeat the anatomy: headline → sentence → exactly 3 bullets → visual
- [ ] Proof is numeric and sourced, placed where the eye lands after the promise
- [ ] Single primary CTA, repeated at close; no competing actions
- [ ] Copy plain, outcome-first, second person, lines < ~80 characters
- [ ] Mobile stack designed first; CTA thumb-reachable; type readable without zoom
- [ ] Audience variant is real (promise/proof/CTA/tone), not noun-swapped
- [ ] Page speed, form friction, and CTA analytics checked
