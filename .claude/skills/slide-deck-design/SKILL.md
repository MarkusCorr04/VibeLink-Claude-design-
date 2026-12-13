---
name: slide-deck-design
description: VibeLink investor decks, pitch decks, and investor updates — 10-slide proof-first structure, deck writing rules, slide-level design, Markdown-to-deck tooling. Use when drafting, designing, restructuring, or reviewing any VibeLink deck or update. Values from design-tokens, arrangement from visual-hierarchy.
---

# Slide Deck Design (VibeLink)

Investors read decks in about 3 minutes. Each slide must earn the next. The deck does not raise capital — the founder does. The deck's only job is to prove worthiness fast enough to get the meeting. Design for the investor's viewpoint, not the founder's: the deck answers questions, it does not create them. Early interruptions in a live pitch mean broken structure, not curious investors.

## The 50-character one-liner (write this first)

Before any slide, write the one-liner: what VibeLink is, for whom, in ≤50 characters. It matters more than the deck. Every slide is then judged against it — a slide that doesn't support the one-liner is cut or rewritten. If the one-liner can't be written, the deck isn't ready to design.

## Structure: 10 slides, proof first

Lead with proof, not problem. Slide 1 carries the strongest number.

1. **Vision / hook** — the one-liner plus the strongest proof number. The first slide earns the second.
2. **Problem** — one specific painful scenario, told concretely. Not a market abstraction; a moment a named kind of person actually hits.
3. **Solution** — how VibeLink removes that pain, in one sentence a stranger can repeat.
4. **Product** — a real product screenshot. Real UI beats rendered mockups and feature lists. Show the thing working.
5. **Why now** — the shift that makes this possible/necessary now: technology, regulation, or behavior change. "Why now" unanswered reads as "why ever."
6. **Traction** — users, growth rate, acquisition method, CAC where known, revenue where it exists. Real numbers, even small ones. Logos and charts over adjectives.
7. **Business model** — monetization in one sentence, then the numbers that support it.
8. **Market** — bottom-up: reachable clubs/students/employers × price, built from actual customer conversations. Top-down TAM percentages ("1% of a huge market") are discounted on sight.
9. **Team** — why this team wins this specific fight. Relevant proof, not biography.
10. **Ask** — specific amount, use of funds, runway it buys, milestone it reaches. Vague asks get vague answers.

Sections can merge for shorter decks (problem+solution, traction+model) but the order holds: proof early, ask last, nothing after the ask except appendix.

## Writing rules (they are design rules)

- **Traction before product description.** Proof outranks explanation everywhere in the deck.
- **Real numbers instead of claims.** "1,101 users across 74 clubs" beats "rapidly growing community." Small real numbers beat big vague ones; investors calibrate on specificity.
- **One idea per slide.** The headline is the takeaway, stated as a claim ("Club leaders onboard their members for us"), not a topic label ("Go-to-Market"). If the headline needs the body text to make sense, rewrite the headline.
- **Tiny fonts and 50-slide decks get skipped.** Body text readable at arm's length on a laptop; if it doesn't fit, the slide has two ideas — split or cut. Appendix holds depth; the 10 slides hold the argument.
- **Plain language.** No "elevate," "seamless," "unleash," "next-gen," "delve." Specific beats impressive.
- **Every number sourced or owned.** External stats carry a source line (the NACE stat blocks on try-vibelink.com/employers are the in-house model: big number, one-line meaning, source). Internal metrics state the period and definition.

## Slide-level design

- Tokens from `design-tokens`: white field, ink text, royal blue as the single signal (key number, CTA, chart highlight). Archivo Expanded Black for slide headlines/numbers where display type is wanted; body type quiet and legible.
- Hierarchy per `visual-hierarchy`: one focal point per slide (usually the number or the screenshot), headline ~2× body, whitespace doubled before adding boxes. First-3-seconds rule applies: the takeaway lands before any detail is read.
- **Stat slides** follow the benchmark anatomy: huge number, one sentence of meaning, source line. One stat per slide region; never a wall of metrics.
- **Charts:** one highlighted series (royal blue), everything else neutral gray; direct labels instead of legends where possible; no 3D, no dual axes, no truncated axes that exaggerate. Data-ink discipline: remove every element that isn't data or a label.
- **Screenshots:** real product, cropped tight to the relevant state, device frame only if it adds context. Never a tiny full-screen capture with unreadable UI.
- Consistent footer: page number and one-line identifier, small and quiet. Same margins, same headline position every slide — repetition reads as confidence.

## Investor update format (recurring template)

Monthly/quarterly updates reuse this skeleton; candor is deliberate, it builds the trust that makes the next ask easier:

- **Highlights** — what moved, with numbers
- **Lowlights** — what didn't, stated plainly with what changes because of it
- **Key metrics** — the same table every time, same definitions, trend visible
- **Asks** — specific introductions, hires, or help, each actionable in one reply

## Tooling: slides as code

Decks live in the repo as Markdown and render to branded output, so agents can draft and version them like code:

- **Marp** — plain Markdown → PDF/PPTX/HTML. Simplest; best for document-like decks and updates.
- **Slidev** — Markdown + Vue; best developer experience, exports PDF/PPTX/PNG/SPA. Use when interactivity or custom components matter.
- **reveal.js** — HTML framework, biggest plugin ecosystem, maximum control. Use when the deck is a web experience.

Whichever tool: one shared theme file carrying the `design-tokens` values (colors, Archivo, spacing), so every deck is on-brand by construction. Never hand-style slides one by one. Export PDF for sending; the Markdown source is the record.

## Anti-patterns

- Problem-first opening with proof buried on slide 7
- Topic-label headlines ("Market Opportunity") instead of claim headlines
- Top-down TAM math; unsourced stats; round fake numbers
- Feature-list product slide instead of a real screenshot
- Tiny fonts, dense slides, 30+ slide main deck
- Vague ask ("raising a seed round") with no amount/runway/milestone
- Appendix material in the main flow; anything after the ask except appendix
- Off-brand styling: invented colors/fonts instead of tokens + shared theme

## Pre-flight checklist

- [ ] 50-character one-liner written; every slide supports it
- [ ] Slide 1 carries the strongest proof number; traction before product description
- [ ] 10 slides or fewer in the main flow; one idea and one claim-headline per slide
- [ ] Real numbers throughout; external stats sourced; market built bottom-up
- [ ] Real product screenshot; charts single-highlight, direct-labeled, honest axes
- [ ] Tokens applied via shared theme; royal blue as signal only; type readable at arm's length
- [ ] Ask is specific: amount, use, runway, milestone; nothing after it but appendix
- [ ] Deck source is Markdown in the repo; PDF exported for sending
