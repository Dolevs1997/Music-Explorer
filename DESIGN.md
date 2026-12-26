---
name: Music Explorer
description: Discover music from around the world
colors:
  night: "#070611"
  night-raised: "#0d0a1b"
  surface-card: "#151027"
  surface-elevated: "#1c1233"
  neon-purple: "#a855f7"
  neon-lilac: "#c084fc"
  violet: "#8b5cf6"
  violet-deep: "#7c3aed"
  text-primary: "#f8fafc"
  text-secondary: "#a99abd"
  text-muted: "#716783"
  border: "#392456"
  field: "#2d2b30"
typography:
  headline:
    fontFamily: "Roboto, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
  body:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1.2rem"
    lineHeight: 1.6
  subtitle:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1.0625rem"
    lineHeight: 1.5
  label:
    fontFamily: "Roboto, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
rounded:
  sm: "5px"
  md: "8px"
  lg: "10px"
  card: "18px"
  pill: "50px"
spacing:
  xs: "8px"
  sm: "10px"
  md: "12px"
  lg: "16px"
components:
  search-bar:
    backgroundColor: "{colors.surface-card}"
    rounded: "{rounded.pill}"
    padding: "6px"
  search-submit:
    backgroundColor: "{colors.neon-purple}"
    size: "40px"
  nav-item:
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.md}"
    padding: "8px 10px"
  nav-item-active:
    textColor: "{colors.neon-lilac}"
    backgroundColor: "{colors.surface-elevated}"
  form-input:
    backgroundColor: "{colors.field}"
    rounded: "{rounded.sm}"
    padding: "10px"
---

# Design System: Music Explorer

## Overview

**Creative North Star: "Neon Night Club"**

A near-black violet room lit by purple neon. Surfaces stay dark so that artwork, titles and the glowing accent carry the energy. Glow marks what is alive or interactive: the logo, a focused search bar, a hovered category.

**Key Characteristics:**

- Dark violet layers, one purple accent family
- Glow on focus and hover
- Rounded, pill-shaped controls
- A persistent player docked at the bottom

## Colors

Violet-black neutrals with a single neon purple voice.

### Primary

- **Neon Purple** (`neon-purple`): primary actions, focus, the logo.
- **Neon Lilac** (`neon-lilac`): active navigation, icons, artist names, hover borders.
- **Violet / Deep Violet**: button hover and gradients.

### Neutral

- **Night** to **Elevated**: page, hovered row, card, raised chip.
- **Text Primary / Secondary / Muted**: titles, supporting data, hints and player chrome.
- **Border**: outlines of cards and the search bar.

Tokens live as CSS variables in `client/src/index.css`.

### Named Rules

**The One Neon Rule.** Purple is the only accent. New screens do not introduce a second accent hue.

## Typography

Roboto (400 and 700) for everything.

- **Headline** (700, 2rem): page titles. The main title uses a white-to-purple gradient fill.
- **Body** (1.2rem, 1.6): default text.
- **Subtitle** (1.0625rem, max 540px): supporting line under a title.
- **Label** (600, 0.9rem): chips, song titles, search text. Never below 16px in mobile inputs.

## Layout

- Centered single column for discovery screens.
- From 1032px a fixed left sidebar holds navigation; below it, a horizontally scrolling bar under the header.
- Song lists are grid rows (number, title, album, duration, menu); the album column drops at 520px.
- Other breakpoints in use: 360, 600, 640, 767 and 768px.

## Elevation & Depth

Depth comes from tonal layers. Shadows are light and reserved.

- **Neon glow** (`--shadow-neon`): hovered category cards.
- **Focus ring** (`0 0 0 3px` in `--border-glow`): search bar.
- **Glass** (blur 6px over translucent night): forms.

## Shapes

Soft corners that grow with size: 5px fields, 8px chips and thumbnails, 10px rows, 18px cards, full pills for search.

## Components

- **Search bar:** pill on card color with a 1px border; round purple submit button inside; purple border and ring on focus; button dims while searching.
- **Navigation item:** icon and label, muted until hover or active, then lilac on elevated.
- **Category card:** 4:3 photo under a violet and dark gradient, name bottom-left; lifts 4px with glow on hover, lilac outline on keyboard focus, motion off with reduced motion.
- **Song row:** 50px thumbnail, bold title over lilac artist; row tints on hover.
- **Forms:** glass panel, dark grey fields, centered.
- **Player bar:** fixed to the bottom, full width, night background, tabular time figures.

## Do's and Don'ts

### Do:

- **Do** use the `:root` variables instead of new hex values.
- **Do** design each screen at phone width as well as desktop.
- **Do** give interactive elements a visible keyboard focus state.

### Don't:

- **Don't** extend the older `--color-*` variables; prefer the `--bg-*`, `--purple-*` and `--text-*` set.
- **Don't** copy the player's leftovers from a light theme (`#e2e2e2` track, `#555` hover) or its green repeat state (`#1db954`); they break the One Neon Rule.
