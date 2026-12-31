# Drago Psicología — Design Guidelines

> **Status: DRAFT**
> Condensed English translation of the design sections of the client brief
> (v1.2, December 2026), taken from the design brief PDF and checked against the
> current live site. UX, navigation, CTA, form, mobile and accessibility
> guidance from `Documento maestro de estructura y arquitectura web` (v1.0,
> December 2026) is included in §8. Content architecture, page sections, SEO,
> legal, technical and business sections are intentionally omitted. More notes
> to be added.

## 1. Brand Feel & Creative Direction

The visual identity should feel:

- Warm, but not childish.
- Professional, but not cold or institutional.
- Current and creative, but not extravagant.
- Calm, yet vital and optimistic.
- Close and human, without losing psychological rigour.
- Adult, inclusive and respectful of diverse experiences.

Creative direction combines three ingredients:

- **Organic blob design (primary language):** organic shapes, curves, colour
  blobs, fluid compositions and controlled asymmetry. They should evoke
  movement, change and individuality, concepts tied to the brand
  positioning. Inspiration reference:
  <https://trends.daisyui.com/trend/organic-blob-design/> — do not copy a
  template or a specific layout from it.
- **Soft claymorphism (secondary resource):** volume, roundness and very
  subtle shadows on some buttons, cards or UI elements. Do not turn the whole
  site into an inflated, overly rounded or childish interface.
- **Editorial design:** strong typographic hierarchy, generous margins, short
  text blocks, clean composition, balance between text, whitespace and graphic
  elements, comfortable reading on desktop and mobile.

## 2. Color System

Working palette: cheerful and contemporary, with turquoise and petrol blue as
identifying colours, ink blue for reading, mandarin as warm accent and dusty
pink as complement. Warm cream is the dominant background.

| Name | HEX | Role | Recommended use |
| --- | --- | --- | --- |
| Ink blue | `#293D49` | Primary text | Paragraphs, navigation, forms, long-form text and headings needing maximum legibility. |
| Petrol blue | `#286778` | Identity & hierarchy | Highlighted headings, links, icons, brand details and some dark blocks. |
| Turquoise | `#38B8B0` | Identifying colour | Organic shapes, illustrations, brand details and selected secondary backgrounds. |
| Mandarin | `#FFAA55` | Warm accent | CTAs and occasional elements that must draw attention. |
| Dusty pink | `#F2B5C4` | Complementary | Featured cards, decorative shapes and secondary backgrounds. |
| Warm cream | `#FFF7F0` | Neutral base | General background and large visual rest areas. |

### Usage hierarchy

- **Ink blue (`#293D49`):** main text colour. Prefer for paragraphs,
  navigation, forms and anything requiring comfortable prolonged reading.
- **Petrol blue (`#286778`):** brand colour for highlighted headings, links and
  iconography. Adds identity and hierarchy without replacing ink blue as the
  main reading colour.
- **Turquoise (`#38B8B0`):** freshness and recognition. Use in illustrations,
  organic shapes, brand details and visual accents; may appear in selected
  secondary backgrounds.
- **Mandarin (`#FFAA55`):** action and emphasis. Use for calls to action and
  occasional elements that must stand out. Do not use as a dominant background
  or for small text unless contrast is sufficient.
- **Dusty pink (`#F2B5C4`):** visual complement. Can be used in featured cards
  and decorative elements, but must not dominate the site.
- **Warm cream (`#FFF7F0`):** base background. Predominant colour, combined
  with white where useful to separate sections and aid reading.

### Approximate surface proportions (flexible guide, not a mathematical rule)

| Colour | Share |
| --- | --- |
| Cream | 55% |
| Turquoise | 20% |
| Petrol blue | 15% |
| Mandarin | 7% |
| Pink | 3% |

### Colour accessibility

- Check WCAG contrast for text, buttons, links, icons and controls.
- Do not use turquoise or mandarin for small text on cream without checking
  contrast first.
- Create darker variants if needed for text, interaction states and elements
  requiring more contrast. Keep the palette identity without compromising
  legibility.

## 3. Cards & Components

Do not make every card pink. Aim for controlled variety, not one card of each
colour without reason.

- **Standard service cards:** cream or white background, ink-blue text,
  petrol-blue title.
- **Featured cards:** dusty pink or very light turquoise background, ink-blue
  text. Use to highlight specific content or services.
- **CTA cards/modules:** soft mandarin, used sparingly, with sufficient text
  contrast. They should stand out without breaking visual harmony.
- **Reusable card grids and FAQ lists:** alternate standard, dusty-pink and
  light-turquoise cards in a repeating neutral/pink/aqua cycle. Keep the
  rotation automatic and consistent across pages rather than styling
  individual cards.

### Consistency criteria

- Turquoise and pink may appear as light backgrounds derived from the main
  colours.
- Reusable content sections carry tone-specific organic blob motifs
  (`section-paper`, `section-cream`, `section-aqua`) at the edges and at low
  opacity, keeping content legible.
- Cards of the same type must keep identical structure, spacing and hierarchy
  even when backgrounds alternate.
- Keep card rotations to neutral, pink and light turquoise; do not mix
  mandarin card backgrounds with the pink/turquoise rotation in the same
  section.
- Buttons have moderately rounded shapes; avoid excessive pills and exaggerated
  shadows.
- Design hover, focus, active and disabled states with accessible contrast.

## 4. Typography

Explore a type pairing with editorial personality:

- A contemporary serif for headings, if it fits the visual identity.
- A highly legible sans serif for body text, navigation and forms.

Final selection should prioritise:

- Legibility.
- Full support for Spanish characters.
- Good web performance.
- Suitable licences.
- Fit with an adult, warm, professional brand.

## 5. Graphic Resources & Photography

- Abstract organic shapes, curves and colour overlaps with intention.
- Section-level organic blobs live in the reusable `BrandMotifs` component so
  new content sections inherit the visual language automatically.
- Abstract illustrations representing transition, identity, connection,
  movement or openness.
- Very subtle textures if they add warmth.
- Simple, consistent iconography with uniform stroke weight.
- Avoid cluttered backgrounds and decorative elements without a function.
- **Photography:** if used, must be authentic and natural. Avoid stereotyped
  stock images of people meditating, hands on head or generic white clinics.
  Images should convey closeness, naturalness, diversity and professionalism.

## 6. Accessibility

Reference target: **WCAG 2.2 level AA**. Check colour contrast, type size and
legibility, keyboard navigation, visible focus states, form labels, alt text,
heading hierarchy, responsive design, and accessible buttons and controls.
Aesthetics must not compromise accessibility.

## 7. Current Site Reference

The live site (<https://dragopsicologia.com/>) was the last design approved by
the client. It uses Poppins throughout and a palette in the same colour family:
midnight purple `#271651`, gold `#ffb10a`, light turquoise `#5cbfc2`, dark
petrol `#236668`, dark slate text `#194b4d` and off-white `#f8f8fa`, plus
purple/pink accents. The client liked those colours and is expected to suggest
a similar palette, so treat the palette above as the proposed direction pending
confirmation.

## 8. UX, Navigation & Forms (from architecture brief v1.0)

- **Navigation:** simple main menu with clear hierarchy, visible access to
  contact/reservation, and a mobile-adapted menu. Keep the main navigation
  order: Inicio, Mujeres y cambio vital, Terapia online, Relaciones y no
  monogamias, Sobre mí, Contacto y reserva.
- **Calls to action:** consistent wording and visual treatment; avoid
  multiplying different messages. Approved examples: «Contacta conmigo»,
  «Quiero empezar», «Conoce cómo trabajo», «Solicitar información»,
  «Reservar una primera sesión», «Descubre cómo puedo acompañarte».
- **Contact and conversion:** make the first step easy and low-pressure; state
  that contacting does not commit the visitor to starting therapy. Contact and
  legal information must be reachable from the header and footer.
- **Forms:** brief, clear and accessible; do not request diagnoses, clinical
  history or detailed sensitive information through the general contact form.
  Mark optional fields as optional and use visible labels, proper input types
  and accessible validation/error states.
- **Mobile-first experience:** comfortable reading, short paragraphs, easy
  tap targets for buttons, optimised images, simple navigation and clear
  visual hierarchy.
- **Accessibility & legibility:** sufficient contrast, adequate text sizes,
  correct heading hierarchy, keyboard navigation, meaningful alt text,
  accessible forms, and never rely on colour alone to convey information.
  Keep WCAG 2.2 AA as the reference target.

## Open items

- Confirm final colour palette and its applications with the client.
- Select final typefaces.
- Confirm draft professional/legal details (collegiate number, postgraduate
  training, payment/cancellation terms, response time, video-call provider)
  before final review.
- Details still to be added by the project owner.
