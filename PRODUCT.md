# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: adult women going through life changes or transitions (identity,
maternity, relationships, work, responsibilities, important decisions), looking for
online psychological support from a specialist who recognizes their situation.

Secondary audiences: any adult seeking online individual therapy (any gender), and
adults working on relationships and non-monogamy (polyamory, open relationships,
relational anarchy, agreements, boundaries, jealousy, communication, conflict,
breakups).

## Product Purpose

Website for Drago Psicología, the online psychology practice of Jennifer Drago. It
presents her professional background, explains the services (specialization in women and
life change, online individual therapy, relationships and non-monogamy), explains how
therapy works, states fees, and lets visitors get in touch or book. Success means
visitors recognize themselves in the described situations and feel able to start contact.

## Positioning

Online psychology practice specialized in women and life change, with a gender and
feminist perspective as part of the professional framework. Individual online therapy is
offered transversally to adults of any gender, and relationships/non-monogamy is a
secondary specialty with its own page. The brand should read as a specialized,
professional practice, not a generalist clinic or a generic wellness brand.

## Operating Context

The practice is online only (no in-person clinic). The site is public-facing in Spanish
and is edited by the client through Nuxt Studio (`/admin`, GitHub-backed). Contact
happens through the site form (name, email, message, privacy checkbox; protected by
Cloudflare Turnstile, sent via Resend, redirects to `/gracias`), WhatsApp, email and
phone. The site deploys to Cloudflare Workers.

## Capabilities and Constraints

- Online-only practice; sessions are held by video call, not in person.
- Spanish is the only site language.
- Current content is authored by the client and must be kept as-is; do not rewrite or
  normalise copy.
- Do not invent testimonials, clinical claims, outcomes, pricing or credentials.
- Current routes: `/` (home), `/mujeres-y-cambio-vital`, `/terapia-online`,
  `/relaciones-y-no-monogamias`, `/sobremi`, `/contacto`, `/tarifas`, `/gracias`,
  `/aviso-legal`, `/politica-de-cookies`, `/politica-de-privacidad`, plus 404.
- Header navigation: Inicio, Mujeres y cambio vital, Terapia online, Relaciones y no
  monogamias, Sobre mí, Contacto y reserva; header CTA "Contacta conmigo".
- Existing contact form fields, Turnstile widget and `/api/submit` behaviour must keep
  working.
- Per-page SEO metadata (`usePageSeo`), `sitemap.xml` (excludes `/gracias`), per-page
  Open Graph images generated with satori/sharp (`scripts/generate-og-images.mjs`), and
  breadcrumbs with `BreadcrumbList` JSON-LD must be preserved.
- Fees content: individual online session 60 € (approx. 50 min); couple/non-monogamy
  group online session 80 € (approx. 60 min); "what's included" pricing section reused
  on `/tarifas` and `/terapia-online`.
- Stack: Nuxt 4 + Nuxt Content v3, Nuxt Studio, deployed on Cloudflare Workers.

## Brand Commitments

- Brand name: Drago Psicología.
- Practitioner: Jennifer Drago Gómez, licensed psychologist (University of Barcelona,
  2011) and accredited Psicóloga Sanitaria, with 10+ years of experience.
- Design direction recorded in `design.md` (draft): warm, professional, current, calm,
  organic blob design as primary graphic language, subtle claymorphism, editorial
  layout, and palette of ink blue, petrol blue, turquoise, mandarin, dusty pink and warm
  cream.
- The current staging implementation already follows this direction: cream base,
  ink/petrol/turquoise/mandarin/pink tokens, organic motifs, Manrope for body text and
  Cormorant Garamond for display headings.

## Evidence on Hand

- Client-authored site copy in `content/` (home, mujeres-y-cambio-vital,
  terapia-online, relaciones-y-no-monogamias, sobremi, tarifas, contacto, gracias and
  legal pages; reusable pricing snippet in `content/sections/tarifas.md`).
- Professional portrait and service images in `assets/img/`; brand logo
  `assets/img/62aa145b82827a6d64c6b7e6_marca_basica_horizontal.svg`; favicons in
  `public/img/favicon/`; generated OG images in `public/img/og/`.
- Real fees and credentials in `content/`; no testimonials, outcome data or booking
  calendar currently on the site.

## Product Principles

- Help the visitor recognize themselves in concrete situations.
- Keep the women-and-life-change specialization prominent without excluding other adults
  from individual online therapy.
- Preserve the client's own words and real credentials; never fabricate claims.
- Communicate warmth and professionalism without a cold, clinical or generic-wellness
  look.
- Make the next step clear and low-pressure: contact by form, WhatsApp or email.

## Accessibility & Inclusion

- Reference target: WCAG 2.2 level AA: contrast, keyboard navigation, visible focus
  states, labelled form controls, meaningful alt text, semantic heading order,
  reduced-motion support and responsive layouts.
- Colour rule from the brief: do not use turquoise or mandarin for small text on cream
  without passing contrast; do not use all palette colours at once in one section.
- The design must be adult, inclusive and respectful of diverse experiences; aesthetics
  must not compromise legibility or accessibility.
- Audience includes people in emotionally vulnerable moments; avoid flashing or urgent
  motion.
