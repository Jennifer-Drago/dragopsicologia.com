# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: adult women going through processes of change or life transitions (identity, maternity, relationships, work, responsibilities, important decisions), looking for online psychological support from a specialist who recognises their situation.

Secondary audiences: any adult seeking online individual therapy (any gender), and adults of any gender exploring or working on relationships and non-monogamy (polyamory, open relationships, relational anarchy, agreements, boundaries, jealousy, communication, conflict, breakups).

## Product Purpose

Website for Drago Psicología, the online psychology practice of Jennifer Drago Gómez. It presents the practice, explains the main specialisation in women and life change, the transversal online individual therapy service and the secondary specialisation in relationships and non-monogamy, explains how therapy works and its practical conditions, states fees, and lets visitors get in touch or request a first session. Success means visitors recognise themselves in the described situations, feel able to start contact without pressure, and find it easy to choose the service that fits their situation.

## Positioning

Online psychology practice specialised in **psicología online para mujeres en procesos de cambio vital**, with a gender and feminist perspective as part of the professional framework. Individual online therapy is offered transversally to adults of any gender, and relationships and non-monogamies is a secondary specialisation with its own page and SEO identity. The brand should read as a specialised, professional practice, not a generalist clinic, a catalogue of disorders or a generic wellness brand. Contacting does not commit the visitor to starting therapy.

## Operating Context

The practice is online only (no in-person clinic). The site is public-facing in Spanish and is edited by the client through Nuxt Studio (`/admin`, GitHub-backed). Contact happens through the site form (name, email, optional service of interest, optional message, privacy checkbox; protected by Cloudflare Turnstile, sent via Resend, redirects to `/gracias`), WhatsApp, email and phone. The site deploys to Cloudflare Workers.

The client brief `Documento maestro de estructura y arquitectura web` (v1.0, December 2026) is the current source of truth for information architecture, page sections, content strategy and UX requirements. `PRODUCT.md` records product context and `design.md` records visual/UX guidance.

## Capabilities and Constraints

- Online-only practice; sessions are held by video call, not in person.
- Spanish is the only site language.
- Content architecture follows the client brief: home, mujeres y cambio vital, terapia online, relaciones y no monogamias, sobre mí, contacto y reserva, thank-you page and legal pages. Pricing lives inside `/terapia-online`.
- Page structure:
  - Home: hero, identification situations, main specialisation, transversal individual therapy, relationships and non-monogamies, about teaser with photo and link, final contact CTA/form.
  - Mujeres y cambio vital: hero, recognition situations, what is a life change, four therapeutic work areas with sub-items, contextual/gender perspective, five-step process with flexibility note, FAQ and final CTA.
  - Terapia online: hero, situations/motives, individual suitability note, three-step how therapy works, practical information (duration/frequency, platform/requirements, privacy, online suitability, fees/payment, cancellations), pricing, about card and final CTA.
  - Relaciones y no monogamias: hero, situations, aspects to work on, approach, modality of care, FAQ and final CTA.
  - Sobre mí: hero without greeting (`Soy Jennifer Drago`), presentation, training and accreditation, professional experience, how psychology is understood, how therapy is practised and final CTA.
  - Contacto y reserva: hero introduction, contact form, WhatsApp/email contact cards and "Qué ocurre después" section including the non-urgent channel notice.
- Current content is authored from the client brief and includes draft copy where the brief provides an idea but no final wording. Draft placeholders requiring client confirmation include: full postal address, official health qualification, professional collegiate number and postgraduate training details, RAPS/centre authorisation data, payment/cancellation/withdrawal specifics, response-time wording, named video-call provider, complaint-sheet procedure and legal review.
- Do not invent testimonials, clinical claims, outcomes, pricing or credentials.
- Current routes: `/` (home), `/mujeres-y-cambio-vital`, `/terapia-online`, `/relaciones-y-no-monogamias`, `/sobremi`, `/contacto`, `/gracias`, `/aviso-legal`, `/politica-de-cookies`, `/politica-de-privacidad`, plus 404. Legacy `/servicios` routes and `/tarifas` redirect to `/terapia-online`.
- Header navigation: Inicio, Mujeres y cambio vital, Terapia online, Relaciones y no monogamias, Sobre mí, Contacto y reserva; header CTA "Contacta conmigo".
- Existing contact form fields, Turnstile widget and `/api/submit` behaviour must keep working. The form now includes an optional service-of-interest field and an optional message.
- Per-page content schema lives in `content.config.ts`; new reusable content blocks include text lists, card sub-lists and numbered steps, FAQ accordions and an about teaser.
- Per-page SEO metadata (`usePageSeo`), per-page JSON-LD graph (`WebSite`, `ProfessionalService`, `Person`, `WebPage`/`AboutPage`/`ContactPage`, `Service`, `FAQPage`), `robots.txt`, `sitemap.xml` (excludes `/gracias`), per-page Open Graph images generated with satori/sharp (`scripts/generate-og-images.mjs`), and breadcrumbs with `BreadcrumbList` JSON-LD must be preserved. Run `pnpm og` after changing page titles/heroes.
- Fees content: individual online session 60 € (approx. 50 min); joint/group non-monogamy online session 80 € (approx. 60 min); prices are final and VAT-exempt (psychological care); "what's included" pricing snippet rendered inside `/terapia-online`.
- Legal content in `content/aviso-legal.md`, `content/politica-de-privacidad.md` and `content/politica-de-cookies.md` was audited on 31 December 2026 against LSSI-CE, RGPD/LOPDGDD, TRLGDCU, RD 1907/1996 and Aragón rules; the full legal audit is kept in the private internal Obsidian vault, not in this public repo. The drafts are improved but not launch-ready: blocking TODOs include Aragón RAPS advertising authorisation, missing professional/collegiate/address data, consumer contracting/withdrawal terms and complaint-sheet procedure. Public email is `contacto@dragopsicologia.com`; remaining mail verification is the destination mailbox provider/DPA behind Cloudflare Email Routing. Do not treat the audit as legal advice or invent compliance claims.
- Stack: Nuxt 4 + Nuxt Content v3, Nuxt Studio, deployed on Cloudflare Workers.

## Brand Commitments

- Brand name: Drago Psicología.
- Practitioner: Jennifer Drago Gómez, licensed psychologist (University of Barcelona, 2011) and accredited Psicóloga Sanitaria, with 10+ years of experience.
- Main specialisation: online psychology for women in life-change processes.
- Transversal service: online individual psychological therapy for adults of any gender.
- Secondary specialisation: relationships and non-monogamies, for adults of any gender, without presenting the practice as generalist or announcing couple therapy beyond what is actually offered.
- Gender/feminist perspective explained accessibly (roles, expectations, care distribution, autoexigencia, guilt, boundaries, identity and autonomy), without requiring patients to identify as feminists or using overly ideological commercial language.
- Design direction recorded in `design.md` (draft): warm, professional, current, calm, organic blob design as primary graphic language, subtle claymorphism, editorial layout, and palette of ink blue, petrol blue, turquoise, mandarin, dusty pink and warm cream.
- The current staging implementation follows this direction: cream base, ink/petrol/turquoise/mandarin/pink tokens, organic motifs, Manrope for body text and Cormorant Garamond for display headings.
- UX commitments from the brief: simple navigation with visible contact access, consistent CTAs, brief/clear/accessible forms without requesting unnecessary clinical information, mobile-first reading and interactions, accessible headings, contrast, keyboard navigation and alt text.

## Evidence on Hand

- Client brief `Estructura y arquitectura web.pdf` / `Documento maestro de estructura y arquitectura web` (v1.0, December 2026) — source of truth for IA and content.
- Site copy in `content/` for home, mujeres-y-cambio-vital, terapia-online, relaciones-y-no-monogamias, sobremi, contacto, gracias and legal pages; reusable pricing snippet in `content/sections/tarifas.md`.
- Professional portrait and service images in `assets/img/`; brand logo `assets/img/62aa145b82827a6d64c6b7e6_marca_basica_horizontal.svg`; favicons in `public/img/favicon/`; generated OG images in `public/img/og/`.
- Real fees and credentials in `content/`; no testimonials, outcome data or booking calendar currently on the site.
- Pending real data: full postal address, official health qualification, collegiate number, postgraduate training details, RAPS/centre authorisation data, concrete payment/cancellation/withdrawal terms, response-time commitment, video-call provider, complaint-sheet procedure and final legal/compliance sign-off.
- Legal audit report: private internal Obsidian vault note (findings, official sources, client TODOs and applied form/privacy/cookie fixes); removed from the public repo on 31 December 2026.

## Product Principles

- Make the main specialisation in women and life change recognisable in a few seconds.
- Help the visitor recognise themselves in concrete situations without reducing the site to a symptom or disorder catalogue.
- Keep the transversal individual online therapy clearly explained without diluting the main positioning.
- Integrate relationships and non-monogamies as a secondary specialisation with its own content, without competing with the main axis.
- Preserve the client's own words, real credentials and careful, non-judgemental language; never fabricate claims.
- Communicate warmth and professionalism without a cold, clinical or generic-wellness look.
- Make the next step clear and low-pressure: contact by form, WhatsApp or email, and explain that contacting does not imply commitment to start therapy.

## Accessibility & Inclusion

- Reference target: WCAG 2.2 level AA: contrast, keyboard navigation, visible focus states, labelled form controls, meaningful alt text, semantic heading order, reduced-motion support and responsive layouts.
- Colour rule from the brief: do not use turquoise or mandarin for small text on cream without passing contrast; do not use all palette colours at once in one section.
- The design must be adult, inclusive and respectful of diverse experiences; aesthetics must not compromise legibility or accessibility.
- Audience includes people in emotionally vulnerable moments; avoid flashing or urgent motion, shame-based copy, overwhelming density and pressure tactics.
- Mobile-first priorities: comfortable reading, short paragraphs, easy-to-tap buttons, optimised images, simple navigation and clear visual hierarchy.
- Legal/cookie information and the non-urgent nature of contact channels are visible and reachable from the site.
