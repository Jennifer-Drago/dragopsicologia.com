import { defineContentConfig, defineCollection, z } from '@nuxt/content';

const actionSchema = z.object({
  label: z.string(),
  to: z.string(),
});

const heroSchema = z.object({
  title: z.string(),
  accent: z.string().optional(),
  subtitle: z.string().optional(),
  cta: actionSchema.optional(),
  secondaryCta: actionSchema.optional(),
});

const sectionSchema = z.object({
  title: z.string(),
  text: z.string().optional(),
  action: actionSchema.optional(),
});

const cardSchema = z.object({
  title: z.string(),
  text: z.string(),
});

const cardSectionSchema = z.object({
  title: z.string(),
  subtitle: z.string().optional(),
  items: z.array(cardSchema),
});

const ctaSchema = z.object({
  title: z.string(),
  text: z.string(),
  action: actionSchema,
});

export default defineContentConfig({
  collections: {
    // Every routable page (home, section pages, contacto, tarifas, sobremi,
    // gracias, legal pages). One collection because they all get looked up
    // the same way: queryCollection('content').path(...).
    // Custom per-page frontmatter fields must be listed here or Content
    // silently strips them when parsing.
    content: defineCollection({
      type: 'page',
      source: {
        include: '**/*.md',
        exclude: ['sections/**'],
      },
      schema: z.object({
        metaTitle: z.string().optional(),
        hero: heroSchema.optional(),
        specialization: sectionSchema.optional(),
        situations: cardSectionSchema.optional(),
        process: cardSectionSchema.optional(),
        relationships: sectionSchema.optional(),
        about: sectionSchema.optional(),
        therapy: sectionSchema.optional(),
        contact: z
          .object({
            title: z.string(),
            name: z.string(),
            paragraphs: z.array(z.string()),
          })
          .optional(),
        themes: cardSectionSchema.optional(),
        intro: sectionSchema.optional(),
        perspective: sectionSchema.optional(),
        motives: cardSectionSchema.optional(),
        functioning: cardSectionSchema.optional(),
        topics: cardSectionSchema.optional(),
        note: sectionSchema.optional(),
        cta: ctaSchema.optional(),
        formTitle: z.string().optional(),
        introText: z.string().optional(),
      }),
    }),

    // Standalone MDC snippets reused inside other pages/components
    // (e.g. the pricing "what's included" blurb rendered on both /tarifas
    // and the terapia online page).
    sections: defineCollection({
      type: 'page',
      source: 'sections/**/*.md',
    }),
  },
});
