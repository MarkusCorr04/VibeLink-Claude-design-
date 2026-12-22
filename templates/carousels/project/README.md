# VibeLink carousels

Four slide sets for Instagram and TikTok, six slides each, 1080 × 1350. Every one is built around something that only makes sense when you swipe: a line that keeps going, a clock that grows, blocks drawn to scale, a blue edge that climbs.

## Which one to use

| You have | Use | Example hook |
|---|---|---|
| A story or an opinion | **One Line** | You came for the free pizza. |
| Real photos from a night | **Countdown** | Doors at 7. You got here at 3. |
| Steps worth saving | **To Scale** | Your first meeting is too long. |
| A better way to say something | **The Climb** | Stop saying you were "just in a club." |

The words in each template are a finished example, written to be posted. For the next post keep the structure and write a new idea. Do not reuse the same hook.

## Rules for every slide

- **Slide 1 is only the hook.** No title card, no "5 tips for". Write five hooks and keep the strongest.
- **One idea per slide.** The story goes in the caption.
- **The last slide gives something back:** a person to send it to, a plan to save, a question to answer. Never "download the app".
- **Talk about what clubs really do.** Chairs, keys, cables, group chats. Specific beats inspiring.
- **Say "you".** Short sentences, sentence case, no exclamation marks.
- **Invent nothing.** No made-up numbers, quotes or members.

## Colour

Two colours do the work: `royal` and `white`, with `navy` for headlines on white and for depth. `blue-100` and `blue-200` are quiet blocks and only take navy text. Never add a third hue, and keep glows and colour-wash gradients out. The one gradient is the navy shading over photos in Countdown.

## Type

Headlines are Archivo Expanded Black, tight, never in capitals. Everything else is Archivo Medium or SemiBold. Break headline lines by hand so each line reads as a phrase.

## Logo

No logo on slides. The blue and the type carry the brand, and the account name is already above the post. The logo files were not available when this was made, so none are included.

## Making a new post

1. Pick a template and open its text limits.
2. Ask Claude: "Use the To Scale template from VibeLink carousels for a post about running an e-board handover."
3. Check it against Slide grid, then shrink slide 1 to thumbnail size. If the hook is hard to read, cut words.

For whoever builds it: slide markup is in each `components/<Template>/preview.html`, styles in `components/bundle.css`, fonts in `fonts/`. Render each `.vl-slide` at 1080 × 1350.

## Where the values come from

Colours follow the VibeLink app palette as recorded on 29 November 2026. They differ from the sampled logo blues in the design-tokens file, which are marked "to confirm". The headline font follows the design-tokens file; Archivo for body text follows the app.
