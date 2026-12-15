---
name: "Saúde Mais 60"
description: "High-contrast, touch-optimized, distraction-free mobile design system for older adults managing daily health and autonomy."
---

## Overview

**Saúde Mais 60** is a senior health and autonomy mobile application designed for older adults (aged 60+) on Android and iOS. The visual language prioritizes effortless legibility, calm predictability, and zero visual clutter. Every screen uses generous whitespace, high-contrast typography (minimum 7:1 contrast ratio on light surfaces), oversized single-tap touch targets (minimum 56px × 56px), and explicit text labels paired with clear, recognizable icons.

## Colors

The palette pairs a **Light Background Mode** (`#F8FAFC` and `#FFFFFF`) with **Dark Slate Blue** (`#0F172A` / `#1E293B`) headers and dark typography for maximum readability (≥ 7:1 contrast). **Emerald Green** (`#00513A`) signals confirmed and primary health actions, while **Warm Yellow** (`#FACC15`) highlights voice assistance and key callouts with dark slate text (`#0F172A`).

- **Primary (Dark Slate Blue):** Used for headers, navigation bars, primary containers, and high-authority controls.
- **Secondary (Emerald Green):** Used for positive health confirmations such as taking medication ("Confirmar Tomado").
- **Accent (Warm Yellow):** Used for the prominent Voice Command ("Ajuda por Voz") button and high-visibility highlights, always paired with `#0F172A` dark text.
- **Surfaces & Text:** Light surfaces (`#F8FAFC`, `#FFFFFF`) paired with `#0F172A` and `#334155` text to exceed WCAG AAA (≥ 7:1) contrast.

```yaml
colors:
  accent-yellow: "#FACC15"
  on-accent-yellow: "#0F172A"
  slate-header: "#1E293B"
  on-slate-header: "#FFFFFF"
  light:
    primary: "#0F172A"
    on-primary: "#FFFFFF"
    primary-container: "#1E293B"
    on-primary-container: "#F8FAFC"
    secondary: "#00513A"
    on-secondary: "#FFFFFF"
    secondary-container: "#D1FAE5"
    on-secondary-container: "#003827"
    tertiary: "#854D0E"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FEF08A"
    on-tertiary-container: "#0F172A"
    error: "#991B1B"
    on-error: "#FFFFFF"
    error-container: "#FEE2E2"
    on-error-container: "#7F1D1D"
    background: "#F8FAFC"
    on-background: "#0F172A"
    surface: "#F8FAFC"
    surface-dim: "#E2E8F0"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F5F9"
    surface-container: "#E2E8F0"
    surface-container-high: "#CBD5E1"
    surface-container-highest: "#94A3B8"
    on-surface: "#0F172A"
    surface-variant: "#E2E8F0"
    on-surface-variant: "#334155"
    outline: "#475569"
    outline-variant: "#94A3B8"
    inverse-surface: "#1E293B"
    inverse-on-surface: "#F8FAFC"
    inverse-primary: "#BCC7DE"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#BCC7DE"
    on-primary: "#0F172A"
    primary-container: "#1E293B"
    on-primary-container: "#F8FAFC"
    secondary: "#7BD8B1"
    on-secondary: "#003827"
    secondary-container: "#00513A"
    on-secondary-container: "#D1FAE5"
    tertiary: "#FACC15"
    on-tertiary: "#0F172A"
    tertiary-container: "#472A00"
    on-tertiary-container: "#FEF08A"
    error: "#FCA5A5"
    on-error: "#450A0A"
    error-container: "#7F1D1D"
    on-error-container: "#FEE2E2"
    background: "#0F172A"
    on-background: "#F8FAFC"
    surface: "#0F172A"
    surface-dim: "#0F172A"
    surface-bright: "#334155"
    surface-container-lowest: "#091426"
    surface-container-low: "#1E293B"
    surface-container: "#1E293B"
    surface-container-high: "#334155"
    surface-container-highest: "#475569"
    on-surface: "#F8FAFC"
    surface-variant: "#334155"
    on-surface-variant: "#E2E8F0"
    outline: "#94A3B8"
    outline-variant: "#475569"
    inverse-surface: "#F8FAFC"
    inverse-on-surface: "#0F172A"
    inverse-primary: "#1E293B"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

Typography is built for low-vision legibility. **Atkinson Hyperlegible** is used for all headings and display text to maximize character distinction (such as `I`, `l`, `1`, and `0`, `O`). **Poppins** is used for body copy and button labels at a minimum of `18px` for all primary reading text, and **Sono** handles tabular numeric indicators. All text is strictly left-aligned; justified text is never used.

```yaml
typography:
  display-lg:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.25px
  display-lg-mobile:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  mono-md:
    fontFamily: "Sono"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
```

## Layout & Spacing

A single-column **Fluid Grid** optimized for `390px` mobile viewports prevents horizontal scanning fatigue. Every interactive element has a minimum touch target of `56px × 56px` (following Fitts's Law), with generous `16px` to `24px` gaps between cards and buttons to prevent accidental taps.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 32px
  page-margin: 20px
```

## Elevation & Depth

Hierarchy relies on **Bold Borders** (`2px` solid `#475569` or `#CBD5E1` outlines) and crisp tonal contrast between the `#F8FAFC` canvas and `#FFFFFF` cards, rather than subtle shadows or translucent blurs.

## Shapes

Generous, friendly rounded corners (`16px` for cards, `12px` for primary buttons, `9999px` for filter chips and pill badges) clearly define interactive boundaries.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

**Zero unnecessary animations or parallax effects.** Transitions are static or instantaneous (`0ms` to `100ms` color/state swap only) to prevent visual fatigue, motion sickness, or dizziness. Only single-tap interactions are used—no double-taps, drag-and-drop, pinch-to-zoom, or swipe gestures.

```yaml
motion:
  state-change:
    duration: 0ms
    delay: 0ms
    timingFunction: linear
  surface-enter:
    duration: 0ms
    delay: 0ms
    timingFunction: linear
```

## Voice & Content Strategy

- **Tone of Voice:** Warm, respectful, clear, and direct in Brazilian Portuguese (e.g., "Olá, Maria", "Confirmar Tomado"). Never patronizing, never technical.
- **Explicit Labels:** Every icon is paired with an explicit text label. Every button uses a concrete action verb ("Confirmar Tomado", "Ver no Mapa", "Ouvir Texto").
- **Left-Aligned Text:** All headings, paragraphs, and list items are left-aligned for predictable eye tracking.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
