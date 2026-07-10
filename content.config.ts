import { defineContentConfig, defineCollection, z } from '@nuxt/content';

export default defineContentConfig({
  collections: {
    // Every routable page (home, servicios index + detail pages, contacto,
    // tarifas, sobremi, gracias, legal pages). One collection because they
    // all get looked up the same way: queryCollection('content').path(...).
    // Custom per-page frontmatter fields must be listed here or Content
    // silently strips them when parsing.
    content: defineCollection({
      type: 'page',
      source: {
        include: '**/*.md',
        exclude: ['servicios/excerpts/**', 'sections/**'],
      },
      schema: z.object({
        title1: z.string().optional(),
        title2: z.string().optional(),
        title3: z.string().optional(),
        cta: z.string().optional(),
        formTitle: z.string().optional(),
        metaTitle: z.string().optional(),
        heroTitle: z.string().optional(),
        heroSubtitle: z.string().optional(),
        heroTitle1: z.string().optional(),
        heorTitle2: z.string().optional(),
      }),
    }),

    // Short excerpts shown on the homepage services grid, one file per
    // service (servicios/excerpts/*.md). Looked up by `stem`, not `title`.
    // NOTE: a leading-underscore filename convention (servicios/_*.md, as
    // used by Nuxt Content v2's "partial" docs) silently fails to parse in
    // v3 — it mangles the resolved path and drops the file. Hence the
    // dedicated subdirectory instead of a filename prefix.
    serviciosExcerpts: defineCollection({
      type: 'page',
      source: 'servicios/excerpts/*.md',
    }),

    // Standalone MDC snippets reused inside other pages/components
    // (e.g. the pricing "what's included" blurb rendered on both /tarifas
    // and the homepage pricing section).
    sections: defineCollection({
      type: 'page',
      source: 'sections/**/*.md',
    }),
  },
});
