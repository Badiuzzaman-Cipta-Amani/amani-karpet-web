import type { CollectionEntry } from "astro:content"

const dateFormat = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "Asia/Jakarta" })

/** e.g. "5 Oktober 2026" */
export const formatDate = (date: Date) => dateFormat.format(date)

/** Minutes to read at ~200 words per minute, never less than 1. */
export const readingMinutes = (body = "") =>
  Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200))

export const articleImage = (entry: CollectionEntry<"artikel">, width = 1200) =>
  `${entry.data.image}?w=${width}&q=80&auto=format&fit=crop`

/** Newest first. */
export const byNewest = (a: CollectionEntry<"artikel">, b: CollectionEntry<"artikel">) =>
  b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf()
