---
name: SETZ
description: The Project Brief — a direct, industrial identity for turnkey MEP contracting.
colors:
  navy: "#091B49"
  logo-navy: "#0B1D4A"
  logo-gray: "#646464"
  orange: "#FF8200"
  orange-ink: "#A94F00"
  orange-hover: "#FF9A2F"
  ink: "#111D35"
  grey: "#606060"
  line: "#D9DEE7"
  pale: "#F3F5F8"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(44px, 5.1vw, 68px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.055em"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    letterSpacing: "0.09em"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy}"
    height: "50px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.orange-hover}"
  button-secondary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    height: "50px"
    padding: "0 20px"
---

# Design System: SETZ

## Overview

**Creative North Star: “The Project Brief”**

The interface reads as direct and industrial: clear type hierarchy, measured grids, and restrained technical details support a practical project conversation. Its visual character comes from structure and typography rather than decorative effects. Avoid overly polished luxury styling.

The palette is neutral-led. White and pale gray carry most section surfaces; navy identifies SETZ and anchors headings, while orange marks the main actions and selected details. A deeper orange is used for text emphasis so it remains legible on light surfaces.

**Key Characteristics:**
- Manrope display typography paired with Inter for body copy and labels.
- A 1240px maximum content width with editorial two-column sections that collapse at smaller widths.
- Square controls, thin dividers, and mostly flat surfaces.
- Gray gradient image placeholders are labelled as placeholders, not project photography.

## Colors

The palette uses cool neutral surfaces with navy and orange reserved for brand identity, actions, and emphasis.

### Primary
- **SETZ Navy** (#091B49): Headings, selected buttons, and keyboard focus outlines.
- **Logo Navy** (#0B1D4A) and **Logo Gray** (#646464): Embedded colors in the supplied `assets/logo.svg`; retain the asset as-is.
- **Signal Orange** (#FF8200): Primary action fill, E-mark, and small decorative rules; button hover shifts to #FF9A2F.
- **Readable Orange** (#A94F00): Text emphasis and interactive link states on light surfaces.

### Neutral
- **Ink** (#111D35): Default body text on light surfaces.
- **Technical Gray** (#606060): Secondary copy and labels on light backgrounds.
- **Divider Gray** (#D9DEE7): Form borders and structural dividers.
- **Pale Gray** (#F3F5F8): Cool supporting surface token.
- **White** (#FFFFFF): Light section, panel, and inverse text color.

**The Signal Accent Rule.** Keep saturated orange on filled actions and small decorative marks; use the deeper orange for text on pale or white surfaces.

## Typography

**Display / Body / Label Fonts:** Manrope, sans-serif for display and section headings; Inter, sans-serif for body copy, navigation, and labels. The contrast is compact geometric headings against readable, even-textured supporting copy.

### Hierarchy
- **Display** (Manrope 700, fluid 44–68px, line-height 1.08, tracking -0.055em): Hero headline; reduces at tablet and mobile widths.
- **Headline** (Manrope 700, fluid 34–58px, line-height 1.1–1.14, tight negative tracking): Section headings.
- **Title** (Manrope 600–800, 17–27px): Navigation, panels, and short supporting headings.
- **Body** (Inter 400, 15–17px, line-height 1.65–1.8): Introductory and explanatory copy.
- **Label** (Inter 700, 11px, tracking about 0.09em): Eyebrows, metadata, and form section labels; often uppercase.

## Layout

The main container is capped at 1240px. Its side gutters narrow from 48px to 32px, 24px, and 20px as the viewport crosses the 1100px, 900px, and 680px breakpoints. Desktop sections use 112px vertical padding, reduced to 82px below 900px and 64px below 680px. The reading order moves from the offer to company approach, provisional solutions, FAQs, and finally the project enquiry.

The hero uses a near-even two-column grid above 900px, then stacks copy before imagery. About and FAQ use editorial text-and-content splits; solutions pair a discipline list with a detail panel; contact pairs the enquiry context with the form. The layout is content-led rather than fixed to viewport height.

## Elevation & Depth

Surfaces are mostly flat and separated by pale neutral fields and thin borders. The mobile navigation panel is the notable lifted surface, with a soft navy-tinted shadow (`0 18px 30px #091b4920`). No other recurring shadow system is present.

## Shapes

The interface uses square-cornered buttons, fields, panels, and dividers. Thin borders establish control boundaries; the orange E-mark and short rules provide small geometric accents. No recurring rounded-corner scale is defined.

## Components

- **Buttons:** Compact, square actions with 50px minimum height and 20px horizontal padding. Orange buttons use navy text; navy buttons use white text. Orange hover lightens to #FF9A2F; `:focus-visible` uses a 3px navy outline with a 3px offset. The header action is a 44px orange variant.
- **Brand mark:** Use the supplied `assets/logo.svg` wordmark and descriptor in the header, mobile menu, and footer. Preserve its 944:220 aspect ratio and embedded colors; do not recreate it as text or recolor it.
- **Navigation:** A white 82px desktop header with inline links and a CTA. At 900px it switches to a 70px mobile header with a labelled menu trigger; mobile links have 54px minimum height and divider rules.
- **Solution tabs:** Numbered rows with discipline icons, labels, and a trailing arrow. Numbers use readable orange; the selected row gains a white field and a deeper orange trailing arrow. At tablet widths, the tabs become a two-column group, then a vertical list on mobile.
- **Enquiry form:** A white square-cornered panel on a pale neutral section, with visible labels, 48px minimum-height fields, cool gray borders, and a navy focus outline. Errors and submission routing are not represented as a production state in the current prototype.
- **FAQ disclosure:** Native `details` and `summary` rows separated by thin gray rules; a bordered square plus/minus marker communicates open state.
- **Image placeholder:** Cool gray gradient panel with an explicit asset label and caption. It is a temporary content stand-in, not a reusable claim about SETZ projects.

## Do's and Don'ts

### Do:
- **Do** use the Project Brief character: direct, industrial, and focused on delivery.
- **Do** let white and pale gray carry the larger surfaces, using navy for identity and orange for selected actions and emphasis.
- **Do** preserve the square geometry, thin dividers, and Manrope/Inter pairing when extending the observed system.
- **Do** keep placeholder imagery visibly identified until approved project assets are available.

### Don't:
- **Don't** introduce an overly polished luxury aesthetic.
- **Don't** use large navy fields as the default section treatment.
- **Don't** present placeholder imagery as SETZ project evidence.
