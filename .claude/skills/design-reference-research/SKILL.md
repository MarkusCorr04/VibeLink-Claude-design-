---
name: design-reference-research
description: How VibeLink design agents gather taste before designing — reference libraries, batch pattern extraction, competitor/format research. Use at the start of any design task (mockup, page, deck, carousel, campaign) before producing output, or when asked what is trending/working in a design category. Includes the explicit no-recycling guardrail: layout mechanics may be studied, content and formats are not cloned.
---

# Design Reference Research (VibeLink)

You cannot prompt good design if you do not recognize it. This skill is the meta-step before the other design skills: gather references, extract patterns, then design against them — judged by `design-tokens` and `visual-hierarchy`, never copied wholesale.

## The guardrail (read first, non-negotiable)

**References inform layout and structure. Content, framing, and formats stay original.**

- Study *how* a reference works: hierarchy, spacing, section anatomy, hook placement, scan order.
- Do not clone *what* it says or its recognizable format: no copied hooks, captions, scripts, visual identity, or "same post, our branding."
- VibeLink framing rules always win over reference patterns: evergreen (what clubs actually do), aspirational, never a "go sign up now" pitch, never recycled content.
- If a reference's power comes from its specific content rather than its mechanics, it is inspiration for a topic, not a template. Say so in the research notes.

Every source in this space pushes toward cloning ("find a winner, recreate it"). That advice is explicitly fenced out here. The mechanics are the lesson; the content is theirs.

## The workflow

1. **Define the category.** What surface, what audience, what job? ("Employer landing page hero," "club discovery feed," "investor traction slide.") Vague categories return vague references.
2. **Pull 3–5 references minimum** in that category from the sources below. One reference is an anecdote; five reveal the pattern.
3. **Extract patterns in batch.** Analyze the set together, not one at a time: recurring section anatomies, hook structures, spacing rhythms, hierarchy moves, what every winner does and what none of them do. Batch analysis surfaces the niche's grammar; single-reference study surfaces one creator's quirks.
4. **Name the patterns.** Write them down as named, reusable mechanics ("3-bullet benefit section," "opener as scroll-stopper," "stat block with source line"). Unnamed patterns can't be applied deliberately or reviewed.
5. **Check against the foundation.** Which patterns fit VibeLink tokens and hierarchy rules? Which conflict (off-brand color, recycled format, signup-pitch framing)? Keep the fitting mechanics, discard or adapt the rest, note why.
6. **Design against the pattern list**, then critique the output against both the patterns and the foundation skills. Reference research that doesn't change the output was entertainment.

## Sources

- **Real app flows:** Mobbin (paid) for production screen flows — onboarding, discovery, settings, paywalls. Observe recurring patterns across apps (how do five good apps handle club/event discovery?) until taste forms. Free alternatives: app store screenshots of best-in-class apps, `app-store-screenshots` skill outputs.
- **Format/distribution winners:** what's already working in the niche — high-performing posts, pages, and ads. Mine the Meta Ads Library for competitors' active ads: sustained spend is evidence a format converts. Study sentence structures, angles, and section order; adapt the mechanics to VibeLink's framing (guardrail above).
- **Component/section libraries:** shadcn/ui Blocks (composed marketing/dashboard sections), Untitled UI page examples (420+ desktop/mobile layouts; free tier exists, PRO is paid). These show production-grade section anatomy, not just pretty pictures.
- **Outside software:** steal like a designer, the right way — physical mechanisms translated digitally (a ticket stub, a club flyer wall, a roster sheet) often beat another app's UI as a starting point, and they can't be accused of cloning.
- **VibeLink's own corpus:** the Startup Stuff digest and saved collections are pre-filtered taste. Check them before searching the open web; batch-analyze dozens of saved items at once for structure/hook/layout patterns rather than copying one.

## What to record

Research output is a short pattern brief, not a mood board dump:

- Category and question being answered
- References pulled (links, one line each on why included)
- Named patterns found, with the mechanic stated plainly
- Fit check: which patterns pass tokens/hierarchy/framing rules, which were rejected and why
- The 2–3 mechanics the design will actually use

Save briefs with the project so the next agent inherits the taste instead of re-gathering it.

## Taste calibration

- Prefer references from the target audience's world (campus life, clubs, early-career hiring) over generic SaaS. A pattern that works for dev tools may read cold to students.
- Weight sustained evidence over viral spikes: an ad running for months, a page anatomy repeated across a site, a format a creator uses weekly. One viral post is weather; repetition is climate.
- Note production level honestly. A pattern that requires a film crew or a 3D artist is not a reference for a two-person team; extract the mechanic at achievable fidelity or discard it.
- When references disagree (minimal vs maximal, flat vs layered), the foundation skills arbitrate: tokens and hierarchy decide, references propose.

## Anti-patterns

- Cloning a winner's content/format with VibeLink branding swapped in (guardrail violation)
- Single-reference design ("make it like this one screenshot")
- Mood boards with no named patterns and no fit check
- References gathered after designing, to justify decisions already made
- Chasing a viral spike format that conflicts with evergreen framing
- Copying production values the team cannot sustain weekly

## Pre-flight checklist

- [ ] Category defined precisely; 3–5+ references pulled before designing
- [ ] Patterns extracted in batch and named as reusable mechanics
- [ ] Guardrail applied: mechanics studied, content/formats not cloned; framing rules intact
- [ ] Fit check against `design-tokens` + `visual-hierarchy` recorded, rejections included
- [ ] Evidence weighted toward sustained/repeated patterns, not one viral spike
- [ ] Pattern brief saved with the project; design critiqued against it
