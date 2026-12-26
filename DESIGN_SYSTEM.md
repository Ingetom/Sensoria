# Sensoria — Design System

This document defines reusable visual rules and UI tokens. Implement these in the project's existing styling approach; do not introduce a new framework solely for this redesign.

## 1. Design principles

1. Calm over decoration.
2. Clarity over density.
3. Consistency over one-off styling.
4. Accessibility from the beginning.
5. Reuse existing components before creating duplicates.

## 2. Color tokens

```css
:root {
  --color-primary: #718B78;
  --color-primary-hover: #607966;
  --color-primary-soft: #DDE8DC;
  --color-lavender: #E9E2F0;
  --color-background: #F8F6F0;
  --color-surface: #FFFFFF;
  --color-text: #303A35;
  --color-text-muted: #68766C;
  --color-border: #E5E7E1;
  --color-success: #557A61;
  --color-warning: #A9793D;
  --color-danger: #A65353;
}
```

Use semantic tokens in components rather than hardcoding hex values repeatedly. Add dark mode only if the existing product already supports it or the implementation scope explicitly includes it. If adding dark mode, define and test a complete semantic palette rather than simply inverting colors.

## 3. Typography

Suggested CSS:

```css
:root {
  --font-ui: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-display: "DM Serif Display", Georgia, serif;

  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 2rem;
}
```

Use the display font only for selected large headings. Body copy, buttons, forms, and chat messages use the UI font.

## 4. Spacing and layout

Use a 4 px base scale:
- 4 px: tight icon/text gap.
- 8 px: compact control spacing.
- 12 px: internal component spacing.
- 16 px: standard spacing.
- 24 px: section spacing.
- 32 px: large section spacing.
- 48 px: major page separation.

Recommended layout:
- Desktop content max-width: 1120–1200 px for general pages.
- Conversation reading column: 680–760 px.
- Forms: keep fields at a readable width.
- Mobile page padding: 16–20 px.
- Desktop page padding: 24–40 px.

## 5. Radius, border, and elevation

```css
:root {
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --border-width: 1px;
  --shadow-soft: 0 4px 18px rgba(48, 58, 53, 0.06);
}
```

Prefer border plus surface contrast over shadows. Avoid heavy drop shadows and thick outlines.

## 6. Component specifications

### Buttons
- Primary: primary green background, white text, clear hover and focus states.
- Secondary: white or transparent surface with subtle border.
- Tertiary: text button for low-emphasis actions.
- Destructive: danger color and explicit confirmation for irreversible actions.
- Include disabled and loading states.
- Button labels should describe the action (“Iniciar conversación”, “Enviar”, “Reintentar”).

### Inputs and composer
- White surface, subtle border, clear label or accessible name.
- Visible focus ring with sufficient contrast.
- Error text placed next to the relevant field.
- Composer supports multiline text where appropriate.
- Do not rely on placeholder text as the only label.
- Send button has an accessible name and disabled state when sending or empty, as appropriate.

### Cards and panels
- White or warm-neutral surface.
- 1 px subtle border.
- 12–18 px radius.
- Consistent internal padding (16–24 px).
- Avoid unnecessary card nesting.

### Chat messages
- Keep a consistent max-width and comfortable line-height.
- Use separate alignment or subtle surface treatment for user and AI messages.
- Ensure both message types remain distinguishable in high-contrast and grayscale contexts.
- Long messages, links, code-like text, and lists must wrap safely.
- Include timestamp only if useful; do not clutter every message.

### Navigation
- Clear current-page state.
- Short labels and consistent icons.
- Mobile navigation must be keyboard and screen-reader accessible.
- Do not expose routes that do not exist.

### Alerts and notices
- Use semantic status styles for info, success, warning, and error.
- Pair color with icon and explanatory text.
- Safety and AI limitation notices must be readable and not hidden in tiny footnotes.

### Empty states
- Explain what the section is for.
- Offer one clear next action.
- Avoid fake data or fabricated activity.

### Loading and errors
- Use restrained skeletons or progress indicators.
- Explain what happened in plain language.
- Provide retry only when retry is valid.
- Preserve user-entered content when possible.

## 7. Accessibility requirements

- Semantic HTML and correct heading hierarchy.
- Keyboard-operable controls.
- Visible focus indicators.
- Labels for all form fields.
- Accessible names for icon-only buttons.
- Meaningful alt text for informative images; empty alt for decorative images.
- Do not communicate state through color alone.
- Aim for WCAG 2.2 AA contrast.
- Respect browser zoom and text resizing.
- Support reduced motion.

## 8. Responsive breakpoints

Use the project's existing breakpoints if present. Otherwise, use these as a starting point:

```css
/* Small screens: default styles */
/* Tablet */
@media (min-width: 768px) { }
/* Desktop */
@media (min-width: 1024px) { }
/* Wide desktop */
@media (min-width: 1280px) { }
```

Do not design only for these exact widths; test fluid behavior between them.
