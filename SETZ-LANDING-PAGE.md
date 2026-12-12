# SETZ Landing Page | Design Build Brief

**Page type:** Single-page B2B landing page  
**Brand:** SETZ  
**Positioning:** Integrated Turnkey MEP Contracting  
**Status:** Structural and visual design specification. Final copy and factual proof points await the client's raw content and verification.

## Design Read

A B2B industrial services landing page for technical and commercial decision-makers, using a confident engineering-led visual language. ENERGY 2 / RHYTHM 3 / MOTION 1.

## Page objective

Make SETZ's integrated turnkey MEP contracting offer immediately understandable, establish confidence in its engineering and delivery approach, clarify the service scope and make it straightforward for a qualified prospect to initiate an enquiry.

## Global shell

### Header

- White background, approved SETZ logo at left.
- Desktop navigation: `About us`, `Solutions`, `Contact`, each anchored to a real section.
- Orange primary action: `Discuss a project` (working CTA; confirm preferred wording and destination).
- Compact mobile header with a labelled `Menu` control. Open state presents the same section anchors and enquiry action.
- Header should remain compact. Sticky behaviour is optional and should be used only if it improves navigation without consuming excessive mobile viewport space.

### Container and spacing

- Use a consistent content container with generous horizontal margins.
- Wide screens: allow larger image/copy splits and strong whitespace.
- Intermediate screens: reduce column proportions and gaps before stacking.
- Mobile: use a dedicated single-column composition, smaller section padding and fluid typography.

## 01. Hero

**Purpose:** State the service proposition immediately and establish the engineering character of SETZ.

**Composition:** Full-width navy field. Two-column desktop composition with copy on the left and an authentic MEP project image on the right. Use a restrained navy overlay only where necessary for legibility. On mobile, stack the text and image; keep the primary CTA close to the headline.

**Content slots:**
- `[POSITIONING LABEL]`
- `[H1: Integrated turnkey MEP contracting proposition]`
- `[SUPPORTING COPY: What SETZ delivers and for whom]`
- Primary CTA: `Discuss a project`
- Optional secondary anchor: `View our solutions`
- `[APPROVED HERO IMAGE: plant room / HVAC / switchgear / coordinated MEP installation]`

**Visual details:** Use a subtle E-inspired horizontal bar as a brand motif, for example as a short divider or image annotation. Do not add a decorative pill badge above the headline. The orange action is the key accent.

**Do not include:** invented project metrics, client logos, certification marks or generic stock claims.

## 02. About Us

**Purpose:** Explain who SETZ is, how it approaches integrated MEP delivery and what a client can expect from its role.

**Composition:** An editorial split section, predominantly white. Use a large project/team/installation image on one side and a text column on the other. A short navy statement or horizontal E motif can create a secondary focal point. Avoid a generic row of company-stat cards unless verified figures are later supplied and genuinely useful.

**Content slots:**
- `[SECTION LABEL: ABOUT SETZ]`
- `[HEADING: Company proposition]`
- `[COMPANY OVERVIEW]`
- `[DELIVERY APPROACH: coordination, accountability, execution]`
- `[OPTIONAL VERIFIED PROOF: certifications, registrations, experience or project evidence]`
- `[APPROVED IMAGE]`

**Optional four-pillar story:** The brand direction refers to a four-pillar story, but the pillars have not yet been defined. Do not invent them. Once supplied, present them as four distinct principles with concise explanations. The visual can be a numbered editorial sequence or four aligned typographic statements, not necessarily four identical icon cards.

## 03. Solutions

**Purpose:** Make SETZ's MEP scope easy to understand and help a prospect identify the relevant service area.

**Composition:** A navy section introduction followed by a white or very light content field. Use a varied service presentation rather than a uniform grid by default. If the final service taxonomy supports it, use one dominant service feature with supporting service rows or panels. Use a technical line diagram only if it accurately explains the relationship between disciplines.

**Content slots:**
- `[SECTION LABEL: SOLUTIONS]`
- `[HEADING: Integrated MEP solutions]`
- `[INTRO: scope and turnkey delivery approach]`
- `[SERVICE CATEGORY 1]` + `[DESCRIPTION]` + `[APPROVED IMAGE OR DIAGRAM]`
- `[SERVICE CATEGORY 2]` + `[DESCRIPTION]` + `[APPROVED IMAGE OR DIAGRAM]`
- `[SERVICE CATEGORY 3]` + `[DESCRIPTION]` + `[APPROVED IMAGE OR DIAGRAM]`
- `[ADDITIONAL CATEGORIES AS CONFIRMED]`

**Service taxonomy:** Pending raw content. Do not assume the exact division of mechanical, electrical, plumbing, HVAC, fire protection, ELV, testing/commissioning or maintenance scopes until SETZ confirms what it offers and undertakes.

**Interaction:** Service links may jump to relevant detail within the section or open a real enquiry action. Do not add tabs or carousels unless the confirmed content volume justifies them.

## 04. Contact

**Purpose:** Convert interest into a practical project enquiry.

**Composition:** A strong navy closing section with a clear heading and concise invitation. Use a two-part layout on desktop: enquiry form on one side and verified contact channels on the other. Stack on mobile.

**Content slots:**
- `[HEADING: Start a project conversation]`
- `[SUPPORTING COPY: Invitation to discuss project requirements]`
- Form fields: Name, Company, Work email, Phone (optional), Service of interest, Project details.
- Submit CTA: `Send project enquiry`.
- `[VERIFIED EMAIL]`, `[VERIFIED PHONE]`, `[VERIFIED LOCATION]` where approved.

**Form behaviour:** Visible labels, appropriate required/optional indicators, client-side validation, submission/loading state, success confirmation and actionable error state. Connect to the approved destination before production. Do not display a fake success state or ship a form that does not submit.

## Footer

A compact navy footer integrated with the Contact section or directly below it.

- Approved SETZ logo.
- Short descriptor: `Integrated Turnkey MEP Contracting`.
- Real section anchors.
- Verified contact details.
- Copyright notice only when the correct legal entity and year are confirmed.
- Do not add empty Product / Company / Resources / Legal columns.

## Component library plan

Use these libraries as implementation foundations, not as the visual design itself:

| Need | Suggested foundation | Application |
|---|---|---|
| Buttons and form controls | shadcn/ui + Radix primitives | Re-style with SETZ colours, radii, type and focus states. |
| Mobile menu | Radix Dialog / Sheet pattern | Labelled trigger, keyboard support, Escape close and focus return. |
| FAQ, if justified by real questions | Radix Accordion / shadcn Accordion | Use only if the final content includes meaningful buyer questions. |
| Form fields | Native HTML controls with shadcn styling | Visible labels, validation and submission feedback. |
| Service pictograms | Tabler Icons or Phosphor Icons | Choose a single family only after checking relevant MEP symbols. |
| Motion | CSS transitions; Motion for React only if needed | Hover/focus/active feedback, no ornamental choreography. |

## Responsive behaviour matrix

| Area | Wide desktop | Tablet / small laptop | Mobile |
|---|---|---|---|
| Header | Logo, section links, primary CTA in one row | Reduce gaps; retain key CTA | Logo and labelled Menu trigger; menu panel for anchors |
| Hero | Two-column copy and image | Narrower split or staggered composition | Stacked copy, CTA, then image; no fixed viewport height |
| About | Editorial image/text split | Split only while both columns remain legible | Single-column sequence with image placed beside its related copy |
| Solutions | Feature-led mixed layout | Two-column or stacked service groups | Single-column service list; no clipped cards or sideways scrolling |
| Contact | Form and contact information side by side | Narrower two-column or stacked | One-column form, full-width submit action |
| Footer | Compact grouped links | Simplified horizontal grouping | Stacked identity, anchors and contact details |

Use content-led breakpoints and test the full width range. All tap targets must be at least 44px, with clear spacing. Avoid fixed-width children and fixed 100vh sections.

## Interaction inventory

| Element | Expected behaviour |
|---|---|
| Logo | Navigate to the top of the page. |
| About navigation | Scroll to `#about`. |
| Solutions navigation | Scroll to `#solutions`. |
| Contact navigation / primary CTA | Scroll to `#contact`. |
| Mobile Menu | Opens and closes; supports keyboard, touch and Escape. |
| Form submit | Validates, submits to configured destination and displays loading/success/error feedback. |
| Optional FAQ | Expands and collapses with keyboard support, only if FAQ content is approved. |

## Asset requirements

1. Approved SETZ logo in SVG or high-resolution transparent format.
2. Hero photograph showing a real, relevant MEP installation.
3. One strong About image, ideally an actual team, site or completed installation image.
4. Service-specific imagery for confirmed solution categories.
5. Optional accurate system/coordination diagram if supplied or approved.
6. Verified contact details and form destination.

If assets are not yet available, use clearly labelled placeholders and do not present generated imagery as real SETZ projects or personnel.

## Content required for the next iteration

- Raw company overview and positioning copy.
- Confirmed MEP service list and descriptions.
- Four-pillar story, if it is part of the intended narrative.
- Project list and approved photography.
- Verified credentials and proof points.
- Target sectors and geographic coverage.
- Preferred contact details, CTA wording and enquiry form destination.

## Design decision register

| Decision | Reason |
|---|---|
| Navy hero and contact section | Frames the page with the strongest approved corporate colour. |
| White About and Solutions content areas | Improves legibility and lets project photography carry detail. |
| Orange primary CTA | Directs attention to the enquiry action without spreading the accent everywhere. |
| Hero split composition | Gives the proposition and authentic engineering evidence equal prominence. |
| Varied About and Solutions layouts | Creates a clear page rhythm and avoids repeated card-grid sections. |
| No invented statistics or testimonials | Protects technical credibility and follows evidence-first requirements. |
| Mobile-specific section reflow | Preserves reading order, image context and touch usability. |

## Build acceptance checks

- One clear H1 and logical heading hierarchy.
- All navigation anchors exist and work.
- No invented facts, testimonials, project credentials or metrics.
- All images have descriptive or intentionally empty alt text and reserved aspect ratios.
- Hero image is eagerly loaded with high fetch priority.
- All controls have visible focus, hover, active and disabled states as appropriate.
- Keyboard and touch interaction work.
- Form has real submission, validation, loading, success and error states.
- No horizontal overflow or clipped content at narrow widths.
- Check intermediate widths, not only desktop and mobile endpoints.
- Respect reduced-motion preferences.
- Run the page and record click-through evidence before calling it production-ready.
