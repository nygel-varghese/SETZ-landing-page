# DESIGN.md

## Reference system: Geotab

**Purpose:** A measured, directional reference for the visual language and interface patterns visible in the supplied Geotab homepage and product-page screenshots. This document records reusable design principles, not a pixel-level clone. The supplied CSS and token extraction are third-party, best-effort static analysis, not official Geotab design documentation.

## 1. Reference character

Geotab presents a technically credible, enterprise-oriented digital experience. Its visual language combines a restrained corporate palette, compact typography, clear content hierarchy, product-led imagery and a long-form narrative that alternates between explanation, interface evidence and conversion points.

The useful reference is its information design and component craft: strong hero hierarchy, clear section transitions, image-and-copy storytelling, structured process explanations, product visuals, card carousels, accordions and a substantial footer.

## 2. Visual language

### Colour observed in extracted tokens

| Role | Value | Reference interpretation |
|---|---|---|
| Background | `#FFFFFF` | Main canvas |
| Foreground | `#25477B` | Frequent text / navy-blue identity |
| Brand / links | `#0059B2` | Primary blue interaction colour |
| Accent 1 | `#25477B` | Deep blue supporting identity |
| Accent 2 | `#0B2032` | Dark navy surface |
| Accent 3 | `#66788C` | Muted blue-grey support |
| Border | `#0078D3` | Blue border / emphasis |
| Neutral | `#EFF2F7`, `#D1D6DD` | Cool light surfaces and dividers |

The extracted token set includes additional blues and neutrals. Do not treat every extracted colour as equally important. The screenshots show a predominantly white canvas, dark navy sections and restrained blue actions.

### Typography observed

- Extracted primary family: Roboto, with Arial as a fallback/body declaration.
- Weights: 400, 500 and 700.
- Type scale: approximately 14px, 16px, 18px, 22px, 24px, 26px, 29px and 32px.
- Common line heights: 1.2, 1.3, 1.4 and 1.5.
- The rendered screenshots suggest clear, compact headings and readable body copy rather than oversized editorial typography.

### Shape and elevation

- Common corner radii cluster around 2–8px, with occasional larger 1rem surfaces.
- Borders are generally fine and functional.
- Shadows are subtle and used sparingly for separation rather than making every component float.
- The visual language is predominantly flat, with emphasis created through contrast, image composition and spacing.

### Spacing and containers

The extracted scale includes compact steps from 5px through 64px. Common maximum container widths are reported around 960px, 1400px and 1630px. Use these as directional reference values only; the source is a static CSS extraction.

### Motion

The extraction reports common durations from 100ms to 500ms, with easing centred on standard ease curves. The screenshots do not establish detailed motion behaviour. Treat transitions as functional feedback, not spectacle.

## 3. Layout and component patterns visible in the screenshots

### Global header

- White navigation surface with compact brand/navigation hierarchy.
- Clear primary action in the header.
- Dense utility/navigation information is visually subordinate to the main page content.
- The header remains visually distinct from the dark hero.

### Hero

- Dark blue hero field creates an immediate focal point.
- Headline and supporting copy sit beside a product or interface visual.
- Primary and secondary actions are grouped beneath the message.
- A controlled blue tonal treatment supports depth and brand recognition.

### Proof and credibility

- Review/rating content appears as a distinct credibility section.
- The reference uses customer or review evidence rather than relying only on abstract claims.
- For SETZ, use only verified credentials, memberships, client marks, certifications or project evidence supplied by the business.

### Process narrative

- A numbered vertical sequence explains a process in a more editorial way than a row of identical cards.
- The timeline gives the page a clear reading path and creates a different rhythm from the hero.

### Alternating feature explanations

- Product pages alternate text and visual evidence, including interface screenshots and hardware photography.
- Some sections use a light neutral field; others use a dark field to make a particular subject stand out.
- The same split layout is not repeated mechanically. Image placement, copy density and background treatment vary.

### Integration / category panels

- Larger image-led panels introduce distinct categories.
- Cards use imagery and concise labels rather than relying on generic icons alone.

### Marketplace / resource cards

- Compact cards support browsing through related solutions or resources.
- Horizontal carousels are used where a collection is naturally browsable.
- For SETZ, use a carousel only if there are enough real projects, service categories or resources to justify it. Do not add a carousel as decoration.

### FAQ and footer

- Accordion rows make a dense question list scannable.
- The footer uses a dark surface, grouped navigation and clear company identity.
- SETZ's one-page scope should result in a simpler footer, not a copied multi-column product footer.

## 4. Reusable interaction patterns

- Header navigation anchored to real page sections.
- Primary and secondary CTA hierarchy.
- Accordion for relevant FAQs, if supplied questions justify it.
- Horizontal carousel for a real, sufficiently large image/resource collection.
- Tabs only where users need to switch between genuinely distinct content sets.
- Hover and focus feedback should be restrained and consistent.

Every interactive element must have a real destination or behaviour. Do not reproduce interface elements merely because they appear in the reference.

## 5. Responsive interpretation

- Desktop: use the available width for strong split compositions and generous image areas.
- Tablet: preserve the two-column composition only while both columns remain legible; otherwise reflow to a stacked or staggered layout.
- Mobile: redesign the hero and section order for a narrow reading path. Stack copy and imagery, simplify navigation, use full-width or comfortably sized actions and avoid horizontal overflow.
- Use fluid type and spacing. Breakpoints should be set where content no longer fits, not copied blindly from device dimensions.

## 6. Reference-derived design principles for SETZ

1. Lead with one clear proposition and a relevant, authentic visual.
2. Use imagery as evidence of the work, not as generic decoration.
3. Vary section composition to suit the information being communicated.
4. Use strong contrast to distinguish the hero, supporting content and final conversion area.
5. Keep component styling restrained so the engineering work remains the visual subject.
6. Use process diagrams, timelines or technical linework only when they clarify scope, coordination or delivery.
7. Use proof only when the underlying facts and permissions are confirmed.

## 7. What not to inherit

- Geotab's blue palette, logo, product UI, wording or brand-specific visual assets.
- SaaS-specific patterns such as software dashboards, marketplace modules or product feature tours where they do not suit an MEP contractor.
- Review stars, ratings, customer logos, metrics or claims without verified SETZ evidence.
- A long page structure simply because the reference is long.

## 8. Provenance and confidence

The visual observations are based on the two supplied screenshots. Token values are taken from the supplied `geotab.com-design.md`, `geotab.com-tokens.css`, `geotab.com-tailwind-theme.css` and `geotab.com-tokens.dtcg.json`. Those files explicitly describe themselves as best-effort static extraction, not official design documentation. Screenshot dimensions are narrow captures, so fine spacing and exact rendered measurements should not be inferred from them.
