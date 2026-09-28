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

- **Scope:** don't change VibeLink branding, colors, copy, layouts, or functionality unless it's needed to implement the icon system correctly.
- **Approved web assets:** store them at `assets/icons/sf-symbols/<sf-symbol-name>.svg`, named by the exact SF Symbol name (for example `house.fill.svg`, `chevron.left.svg`). Only files in that folder count as approved for rendering priority 2.
- **Flagging:** when an icon has no mapped SF Symbol, or its approved asset is missing, leave a visible placeholder labelled with the intended SF Symbol name (for example `[SF: bell.fill]`) and list it in your reply. Never quietly substitute another icon set.
- **Audits:** when auditing a screen, report each non-compliant icon with its location, what it is now, and the SF Symbol that replaces it. Also report whether it's outline or filled, and why.
