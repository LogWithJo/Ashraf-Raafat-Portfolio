---
name: "Ashraf Raafat — Executive Compliance Portfolio"
description: "Minimal, calm, and trustworthy design system for a senior Social Insurance & Government Relations executive CV."
---

## Overview

A refined, minimal, and trustworthy interactive CV design system for Ashraf Raafat, Social Insurance & Government Relations Section Head in Cairo, Egypt. Built on generous whitespace, crisp 1px borders, 12px rounded corners, and zero shadows or gradients, it conveys institutional reliability and clarity across both light and dark modes.

## Colors

The palette pairs a deep authoritative navy (`#1E3A5F` in light, `#7DA7D9` in dark) for primary actions and headings with a restrained teal (`#0F766E` in light, `#2DD4BF` in dark) reserved strictly for impact numbers, links, and result badges.

- **Background & Surface:** Crisp slate-tinted white (`#F8FAFC` / `#FFFFFF`) in light mode and deep midnight navy (`#0B1220` / `#111A2E`) in dark mode, with subtle alternating section backgrounds (`#F1F5F9` / `#0F172A`).
- **Primary:** Deep navy (`#1E3A5F`) with white text in light mode; soft steel blue (`#7DA7D9`) with deep navy text in dark mode.
- **Accent:** Teal (`#0F766E` / `#2DD4BF`) used sparingly for key metrics, links, and highlight badges (`#CCFBF1` / `#134E4A`).

```yaml
colors:
  light:
    background: "#F8FAFC"
    on-background: "#0F172A"
    surface: "#FFFFFF"
    on-surface: "#0F172A"
    surface-alt: "#F1F5F9"
    on-surface-alt: "#0F172A"
    muted: "#475569"
    border: "#E2E8F0"
    primary: "#1E3A5F"
    on-primary: "#FFFFFF"
    accent: "#0F766E"
    on-accent: "#FFFFFF"
    accent-soft: "#CCFBF1"
    on-accent-soft: "#0F766E"
  dark:
    background: "#0B1220"
    on-background: "#E2E8F0"
    surface: "#111A2E"
    on-surface: "#E2E8F0"
    surface-alt: "#0F172A"
    on-surface-alt: "#E2E8F0"
    muted: "#94A3B8"
    border: "#22304D"
    primary: "#7DA7D9"
    on-primary: "#0B1220"
    accent: "#2DD4BF"
    on-accent: "#0B1220"
    accent-soft: "#134E4A"
    on-accent-soft: "#CCFBF1"
```

## Typography

**Plus Jakarta Sans** is used across all headline and body roles, leveraging its clean geometric proportions, open counters, and crisp tabular numerals for metrics and career dates.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

A single-column page shell constrained to a maximum content width of `1100px` with generous vertical rhythm between sections (`64px`–`80px` on desktop, `48px` on mobile) and alternating subtle section backgrounds. An 8px base spacing grid governs internal card padding (`24px`), grid gaps (`16px`–`24px`), and button padding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Strictly flat architecture: **no box shadows, no drop shadows, and no gradients**. Hierarchy is established through alternating background planes (`background` vs. `surface-alt`), elevated card surfaces (`surface`) with crisp `1px` solid borders (`border`), and disciplined whitespace.

## Shapes

Cards, buttons, and interactive containers share a consistent `12px` (`md`) border radius. Skill chips and result badges use `9999px` (`full`) pill radii, and the hero portrait uses a `9999px` circular frame.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, crisp, and restrained:
- Scroll-triggered section fade-ins decelerate smoothly (`400ms`).
- Impact numbers animate with a smooth count-up on view.
- Cards and buttons respond to hover with a subtle `-2px` vertical lift and border/background transition (`180ms`), without layout shifts or shadows.

```yaml
motion:
  hover-lift:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  section-enter:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, factual, and institutional—highlighting measurable compliance outcomes (`100% on-time`, `0 penalties`, `15+ years`).
- **Numbers:** Always formatted with `tabular-nums` for alignment across stat cards and timeline dates.
- **Bilingual Support:** Supports both English (`LTR`) and Arabic (`RTL`) via the header `AR | EN` switch.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
