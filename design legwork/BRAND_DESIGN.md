# BRAND_DESIGN.md

## SETZ | Integrated Turnkey MEP Contracting

**Document status:** Initial digital design direction, based on the supplied brand guideline. Copy, project evidence, service taxonomy and contact details remain subject to client confirmation.

## 1. Brand expression

SETZ should present as an integrated MEP contracting business with a clear sense of engineering discipline, coordination and delivery responsibility. The experience should feel assured, technically credible and organised, without resorting to exaggerated claims or generic construction imagery.

**Core expression:** Integrated MEP solutions. Coordinated execution. Engineering excellence. Turnkey delivery.

**Audience:** Property developers, consultants, main contractors, asset owners and other organisations procuring MEP contracting services. This audience definition is a working design assumption and should be confirmed.

**Design Read:** A B2B industrial services landing page for technical and commercial decision-makers, in a confident engineering-led visual language. ENERGY 2 / RHYTHM 3 / MOTION 1.

## 2. Colour system

The approved brand colours are the source of truth. The Geotab reference palette must not be imported into SETZ's identity.

| Token | Value | Intended use |
|---|---|---|
| `setz-navy` | `#091B49` | Primary brand colour; hero, footer, headings, structural surfaces and navigation emphasis |
| `setz-orange` | `#FF8200` | Primary CTA and a small number of high-priority accents |
| `setz-grey` | `#606060` | Supporting text, secondary information and technical labels |
| `setz-white` | `#FFFFFF` | Main canvas, negative space and contrast |

### Colour balance

The guideline's suggested balance is a directional composition target:

- 50% white
- 30% navy
- 15% grey
- 5% orange

Do not force these percentages mechanically. Maintain a predominantly white content canvas, use navy for the main structural moments, and reserve orange for decisive actions. Do not use orange for small text on white.

### Practical surface extensions

The brand guideline does not specify a full neutral scale. For implementation, derive only the minimum supporting tints needed for borders and pale section backgrounds from the approved grey or navy. Keep these as functional neutrals, not additional brand colours, and verify text contrast before use. Do not introduce new saturated colours.

## 3. Typography

| Role | Typeface | Weight | Direction |
|---|---|---|---|
| Display / page headings | Manrope | 600–700 | Confident, geometric, compact but not condensed |
| Body / UI | Inter | 400–500 | Practical, legible and neutral |
| Labels | Inter | 500–600 | Short uppercase labels, restrained tracking |

Use sentence case for headlines. Use uppercase only for short labels and navigation metadata. Maintain consistent left alignment and generous margins.

Recommended digital body size is 16–18px; captions 12–14px. Headings should use a responsive scale, not a fixed desktop size. The logo lettering is custom and must not be recreated using either typeface.

## 4. Graphic language

### Photography

Prioritise authentic, high-quality images of:

- MEP engineering teams at work, where approved for use.
- Plant rooms and mechanical installations.
- Switchgear, electrical distribution and control systems.
- HVAC equipment, ductwork and ventilation systems.
- Pipework, pumps and plumbing infrastructure.
- Modern built environments where the MEP work is visible or relevant.

Use natural lighting, clean compositions and restrained navy overlays where text needs contrast. Avoid generic hard-hat stock photography, staged handshakes, abstract city skylines and unrelated architectural interiors.

### Graphic motif

Use simple horizontal bars inspired by the letter E as the recurring brand gesture. The motif can appear in section markers, dividers, image annotations or small navigation details. It must remain subtle and consistent, not become a repeating background texture.

Fine technical lines may be used to explain system relationships, coordination or scope. Do not use generic blueprint grids as decoration.

### Iconography

Use a consistent, technically appropriate line-icon family for service categories. Choose symbols that clearly represent mechanical, electrical, plumbing, HVAC or related scopes. Avoid decorative gears and lightning symbols in the logo. Do not use icons where a service photograph or a clear text label communicates better.

## 5. Layout principles

- White header with the approved SETZ logo and only real section destinations.
- Navy hero with a strong headline, concise supporting copy, one orange primary action and authentic MEP imagery.
- Clear separation between the four agreed page sections: Hero, About Us, Solutions and Contact.
- Use asymmetric split layouts and image-led storytelling to create rhythm.
- Use navy surfaces for high-emphasis sections, not as an alternating background gimmick.
- Keep content within a consistent maximum-width container, with generous side margins.
- Use a small, consistent radius system. Avoid pill-shaped cards and over-rounded controls.
- Use borders as structural separators. Apply shadows only where an element genuinely needs elevation.

## 6. Component language and library strategy

Use a component system as a source of robust primitives, then style it to the SETZ identity. Do not ship a stock component-library aesthetic.

### Recommended implementation stack

- **Tailwind CSS:** layout, responsive utilities and token application.
- **shadcn/ui:** selectively use accessible, composable primitives for buttons, accordions, navigation menus and form controls. Treat it as source code to customise, not a finished visual theme.
- **Radix UI:** use the underlying accessible interaction primitives where useful, especially for accordion, dialog and mobile navigation behaviour.
- **Motion for React:** optional, limited to purposeful transitions. The design's MOTION dial is 1, so no scroll choreography, parallax or perpetual animation is required.
- **Tabler Icons or Phosphor Icons:** evaluate a consistent, relevant set for technical service pictograms. Do not mix icon families. The final choice should be made after reviewing the available MEP glyphs and their visual weight.

### Component styling rules

- Buttons: clear rectangular geometry, visible focus state, minimum 44px touch target. Orange is reserved for the primary action; secondary actions use navy/white treatments.
- Cards: use selectively, with varied composition based on content priority. Avoid identical cards for every service.
- Accordion: use only for real questions that SETZ's buyers ask. Ensure keyboard operation and clear expanded state.
- Forms: visible labels, useful validation, submission feedback and clear error handling.
- Navigation: desktop links map to actual page anchors. Mobile navigation must have a visible label or otherwise clearly discoverable trigger.

## 7. Motion and interaction

**MOTION 1:** hover, focus, active and short state transitions only.

Motion should communicate interaction feedback, not create spectacle. Avoid endless loops, floating elements, parallax, scroll-pinned sections and decorative reveal animations. Respect `prefers-reduced-motion`.

## 8. Responsive behaviour

Mobile is a distinct composition, not a compressed desktop page.

- Header: compact brand lockup with a clearly labelled Menu control; menu opens as a simple panel or sheet and can be closed by keyboard and touch.
- Hero: stack headline, copy, actions and image in a deliberate order. Avoid a fixed 100vh hero.
- About: stack image and copy; preserve the strongest visual evidence near the relevant text.
- Solutions: use a single-column list or a two-column layout only when each item remains readable. Avoid tiny service cards.
- Contact: stack form fields and contact details; keep the submit action full-width where useful.
- Breakpoints: establish content-led small, intermediate and wide states. Test the continuous range, including tablet and small laptop widths.
- No horizontal overflow, clipped copy or undersized tap targets.

## 9. Accessibility and quality

- Meet WCAG AA contrast: 4.5:1 for normal text and 3:1 for large text.
- Orange on white is not suitable for small text. Use orange for filled CTA surfaces with an appropriately contrasting label, subject to contrast testing.
- Provide visible keyboard focus, semantic headings, descriptive image alt text and accessible names for icon-only controls.
- All controls must work by keyboard and touch.
- Use real destinations for navigation and real submission behaviour for forms.
- Reserve media aspect ratios to prevent layout shift. The hero image should load eagerly with high priority.
- Do not publish unverified project counts, years of experience, certifications, client logos, testimonials, performance claims or sustainability claims.

## 10. Content and evidence rules

The brand voice is professional, reliable, innovative in practical terms and responsible.

Prefer precise descriptions of scope, coordination, execution, quality, safety and delivery commitments. Explain what SETZ does and what responsibilities it undertakes. Avoid unverified superlatives, guaranteed savings and unsupported performance promises.

Use only verified company information and approved project imagery. Where information is missing during design, use visibly labelled placeholders such as `[PROJECT IMAGE]`, `[VERIFIED CERTIFICATION]` or `[APPROVED CONTACT DETAILS]`. Do not make placeholders look like real evidence.

## 11. Design decision register

| Decision | Reason |
|---|---|
| Navy-led hero | Establishes authority and aligns with the approved corporate colour system. |
| White content canvas | Preserves clarity and gives technical imagery room to read. |
| Orange primary CTA | Creates a clear action hierarchy while respecting the 5% accent guidance. |
| Manrope + Inter | Follows the supplied type system and separates expressive headings from practical body text. |
| E-inspired horizontal motif | Creates a recognisable SETZ graphic signature from the supplied guideline. |
| Authentic MEP photography | Makes the service tangible and supports credibility without invented claims. |
| Varied section compositions | Gives the four-section narrative a deliberate rhythm rather than a repeated card template. |
| Restrained motion | Supports a professional engineering experience and the MOTION 1 dial. |
| Mobile-specific reflow | Keeps technical content readable and actions usable across screen sizes. |

## 12. Open items before production

- Approved SETZ logo files and usage variants.
- Confirmed service taxonomy and exact MEP scope.
- Approved project photography and usage permissions.
- Verified credentials, registrations, certifications and memberships, if any.
- Verified contact details and preferred enquiry destination.
- Whether the enquiry form should submit to email, CRM or another endpoint.
- Final audience and geographic coverage.
