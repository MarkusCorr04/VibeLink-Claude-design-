---
name: ios-iconography
description: VibeLink's iOS icon system — the source of truth for every UI icon decision. Use whenever creating, editing, or auditing any VibeLink screen, component, mockup, or prototype that contains icons (navigation, tab bars, buttons, menus, notifications, search, profile, calendar, messaging, camera, QR code, settings, back arrows, share actions, and other system UI). Enforces Apple SF Symbols; forbids Material, Android, Font Awesome, and emoji icons.
---

# iOS Iconography Rules

## Platform
This product is designed to visually match a native iPhone/iOS interface.

## Icon System
- Use Apple SF Symbols as the canonical reference for all system UI icons.
- Never use Material Symbols, Material Icons, Android icons, Font Awesome, or emoji characters as substitutes for UI icons.
- Prefer established SF Symbol names whenever an equivalent exists.
- Maintain Apple's native proportions, stroke weights, optical alignment, and rounded geometry.
- Do not redraw or approximate an SF Symbol with a generic SVG if an appropriate SF Symbol already exists.

## Common Symbol Mapping

- Phone → `phone` / `phone.fill`
- Messages → `message` / `message.fill`
- Settings → `gearshape` / `gearshape.fill`
- Search → `magnifyingglass`
- Home → `house` / `house.fill`
- Profile → `person` / `person.fill`
- Groups → `person.2` / `person.2.fill`
- Calendar → `calendar`
- Notifications → `bell` / `bell.fill`
- Camera → `camera` / `camera.fill`
- Photos → `photo`
- Add → `plus`
- Close → `xmark`
- Back → `chevron.left`
- Forward → `chevron.right`
- More → `ellipsis`
- Share → `square.and.arrow.up`
- Location → `location` / `location.fill`
- QR Code → `qrcode`
- Check-in / confirmation → `checkmark.circle` / `checkmark.circle.fill`

## Rendering Priority

1. If the implementation environment supports SF Symbols natively, use the actual SF Symbol by system name.
2. If this is a web-based prototype that cannot render SF Symbols natively, use approved locally stored assets that visually correspond to the selected SF Symbol.
3. If neither is available, stop and flag the missing asset rather than silently substituting a Material/Android icon.

## Visual Rules
- Match iOS icon sizing and optical weight.
- Use monochrome icons unless the design explicitly calls for multicolor treatment.
- Selected navigation states may use filled variants where appropriate.
- Unselected navigation states should generally use outline variants.
- Keep icon alignment, padding, and tap-target spacing consistent with Apple Human Interface Guidelines.

## Applying These Rules

- **Scope:** don't change VibeLink branding, colors, typography, copy, layouts, or functionality unless it's needed to implement the icon system correctly (for example, icon alignment).
- **Approved web assets:** `assets/icons/sf-symbols/<sf-symbol-name>.svg`, named by the exact SF Symbol name (`house.fill.svg`, `chevron.left.svg`). Only files in that folder are approved for rendering priority 2.

## Icon Component (always use it)

Never insert SVG files or markup by hand. Reference every icon by its SF Symbol name through the `<sf-symbol>` component:

```html
<link rel="stylesheet" href="assets/icons/sf-symbol.css">
<script type="module" src="assets/icons/sf-symbol.js"></script>

<sf-symbol name="house" context="tab" selectable selected label="Home"></sf-symbol>
<sf-symbol name="chevron.left" context="nav" label="Back"></sf-symbol>
<sf-symbol name="bell" context="notification"></sf-symbol>
```

- `name`: the base SF Symbol name. Don't write `.fill` for stateful icons; let state choose the variant.
- `selected`: switches to the `.fill` variant when Apple ships one (house, person, person.2, message, bell, camera, photo, gearshape, location, phone, checkmark.circle, square.and.arrow.up). Symbols without a fill variant (calendar, magnifyingglass, plus, xmark, chevrons, ellipsis, qrcode) stay as they are. Unselected icons always use the outline variant.
- `selectable`: add it to every tab or toggle icon so the asset checker also requires its `.fill` file.
- `label`: accessible name for icon-only controls. Leave it off for decorative icons.
- `context`: sets the glyph height. Width always follows the symbol's own aspect ratio and is never forced square.

| context | size (pt) | use |
|---|---|---|
| `tab` | 25 | tab bar items |
| `nav` | 22 | navigation bar buttons: back, share, more, close |
| `button` | 17 (default) | icons inside labelled buttons |
| `inline` | 15 | inline actions next to body text |
| `settings-row` | 17 | leading glyph in settings or list rows |
| `notification` | 20 | notification rows and banners |
| `profile` | 20 | profile header actions |
| `caption` | 12 | metadata beside caption text |

Icons are monochrome and use the surrounding text color (`color:`), so brand colors come from the existing CSS. Tap targets come from the control around the icon: at least 44×44pt, per the HIG.

## Missing Assets

If an SF Symbol asset is unavailable:
1. Leave that icon location unrendered in the finished visual. The component keeps the slot's space empty.
2. Report the missing asset to the user separately, in your reply, not in the design.
3. Give the exact filename to add, e.g. `assets/icons/sf-symbols/xmark.svg`.
4. Never replace it with an Android, Material, generic web icon, emoji, or self-drawn approximation.

Visible `[SF: name]` placeholders are allowed only in developer/debug views (`<html data-sf-debug>` or the element's `debug` attribute). Never use them in presentation-ready VibeLink designs, mockups, or App Store screenshots.

Before finishing any UI work, run `node scripts/check-sf-symbols.mjs`. It lists the available symbols and every referenced symbol file that is missing. Include that missing list in your reply.
