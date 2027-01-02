import { defineContentConfig, defineCollection, z } from '@nuxt/content';

// Studio renders plain z.string() fields as single-line inputs. Copy fields
// that hold sentences or paragraphs use a textarea editor instead.
const textarea = () => z.string().editor({ input: 'textarea' });

const actionSchema = z.object({
  label: z.string(),
  to: z.string(),
});

const heroSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.string(),
  accent: z.string().optional(),
  subtitle: textarea().optional(),
  byline: z.string().optional(),
  cta: actionSchema.optional(),
  secondaryCta: actionSchema.optional(),
});

const sectionSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  text: textarea().optional(),
  items: z.array(textarea()).optional(),
  numbered: z.boolean().optional(),
  action: actionSchema.optional(),
});

const cardSchema = z.object({
  title: z.string(),
  text: textarea(),
  items: z.array(z.string()).optional(),
  action: actionSchema.optional(),
});

const cardSectionSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  subtitle: textarea().optional(),
  note: textarea().optional(),
  numbered: z.boolean().optional(),
  columns: z.union([z.literal(2), z.literal(3)]).optional(),
  items: z.array(cardSchema),
});

const faqSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  subtitle: textarea().optional(),
  items: z.array(
    z.object({
      question: z.string(),
      answer: textarea(),
    })
  ),
});

const ctaSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  text: textarea(),
  links: z.array(actionSchema).optional(),
  action: actionSchema,
});

const practicalInfoSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  items: z.array(
    z.object({
      value: z.string(),
      label: z.string(),
    })
  ),
  text: textarea().optional(),
  action: actionSchema.optional(),
});

const modalitySchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  items: z.array(
    z.object({
      title: z.string(),
      subtitle: z.string(),
      text: textarea(),
      price: z.string(),
      duration: z.string(),
    })
  ),
  note: textarea(),
});

const channelsSchema = z.object({
  title: z.string(),
  whatsapp: z.object({
    title: z.string(),
    text: textarea(),
  }),
  email: z.object({
    title: z.string(),
    text: textarea(),
  }),
  note: textarea(),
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
        description: textarea().optional(),
        hero: heroSchema.optional(),
        specialization: sectionSchema.optional(),
        situations: cardSectionSchema.optional(),
        recognition: sectionSchema.optional(),
        process: cardSectionSchema.optional(),
        relationships: sectionSchema.optional(),
        about: sectionSchema.optional(),
        therapy: sectionSchema.optional(),
        contact: z
          .object({
            title: z.string(),
            name: z.string(),
            paragraphs: z.array(textarea()),
          })
          .optional(),
        themes: cardSectionSchema.optional(),
        change: cardSectionSchema.optional(),
        intro: sectionSchema.optional(),
        perspective: sectionSchema.optional(),
        motives: cardSectionSchema.optional(),
        functioning: cardSectionSchema.optional(),
        topics: cardSectionSchema.optional(),
        philosophy: sectionSchema.optional(),
        approach: sectionSchema.optional(),
        modality: sectionSchema.optional(),
        modalities: modalitySchema.optional(),
        areas: cardSectionSchema.optional(),
        practicalInfo: practicalInfoSchema.optional(),
        note: sectionSchema.optional(),
        faq: faqSchema.optional(),
        cta: ctaSchema.optional(),
        formTitle: z.string().optional(),
        introText: textarea().optional(),
        channels: channelsSchema.optional(),
        afterContact: cardSectionSchema.optional(),
        emergencyNotice: textarea().optional(),
        reasonLabel: z.string().optional(),
        whatIs: sectionSchema.optional(),
        howApplied: sectionSchema.optional(),
        exclusively: sectionSchema.optional(),
        feminist: sectionSchema.optional(),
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
