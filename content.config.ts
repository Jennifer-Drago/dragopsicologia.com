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
  id: z.string().optional(),
  title: z.string(),
  text: z.string().optional(),
  items: z.array(z.string()).optional(),
  action: actionSchema.optional(),
});

const cardSchema = z.object({
  title: z.string(),
  text: z.string(),
  items: z.array(z.string()).optional(),
});

const cardSectionSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  numbered: z.boolean().optional(),
  columns: z.union([z.literal(2), z.literal(3)]).optional(),
  items: z.array(cardSchema),
});

const faqSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  items: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ),
});

const ctaSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  text: z.string(),
  action: actionSchema,
});

export default defineContentConfig({
  collections: {
    // Every routable page (home, section pages, contacto, sobremi, gracias,
    // legal pages). One collection because they all get looked up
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
        change: sectionSchema.optional(),
        intro: sectionSchema.optional(),
        perspective: sectionSchema.optional(),
        motives: cardSectionSchema.optional(),
        functioning: cardSectionSchema.optional(),
        topics: cardSectionSchema.optional(),
        approach: sectionSchema.optional(),
        modality: sectionSchema.optional(),
        note: sectionSchema.optional(),
        faq: faqSchema.optional(),
        cta: ctaSchema.optional(),
        formTitle: z.string().optional(),
        introText: z.string().optional(),
        afterContact: sectionSchema.optional(),
        reasonLabel: z.string().optional(),
      }),
    }),

    // Standalone MDC snippets reused inside other pages/components
    // (e.g. the pricing "what's included" blurb rendered on the terapia
    // online page).
    sections: defineCollection({
      type: 'page',
      source: 'sections/**/*.md',
    }),
  },
});
