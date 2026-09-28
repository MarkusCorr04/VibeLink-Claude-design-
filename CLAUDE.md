# VibeLink

## Design-system rule: iOS iconography (persistent)

`.claude/skills/ios-iconography/SKILL.md` is the source of truth for every UI icon decision in this repo. Load and follow it before you create, edit, or audit any VibeLink screen, component, mockup, prototype, or App Store screenshot. This applies to every piece of UI work here, not just one screen.

In short:
- Use Apple SF Symbols only, rendered from `assets/icons/sf-symbols/` through the `<sf-symbol name="…">` component (`assets/icons/sf-symbol.js` + `sf-symbol.css`). Never insert SVGs by hand. No Material, Android, Lucide, Font Awesome, generic web, or emoji icons.
- Use `selected` to get the `.fill` variant. Unselected icons stay outline. Set size with `context` (tab, nav, button, inline, settings-row, notification, profile, caption). Never distort an icon's aspect ratio.
- If an asset is missing, leave the slot empty in the finished design and tell the user the exact filename to add. Never put `[SF: …]` placeholders in presentation-ready work. Run `node scripts/check-sf-symbols.mjs` before finishing.
- Don't change branding, colors, typography, copy, layouts, or functionality unless proper icon alignment requires it.
