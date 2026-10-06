import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const artikel = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/artikel" }),
  schema: z.object({
    title: z.string(),
    /** Meta description: aim for 140–160 characters. */
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    image: z.url(),
    imageAlt: z.string(),
    tags: z.array(z.string()).default([]),
    /** Service the article promotes at the end, by its id in services.json. */
    service: z.string().optional(),
  }),
})

export const collections = { artikel }
