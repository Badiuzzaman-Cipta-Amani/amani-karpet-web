import type { CollectionEntry } from "astro:content"
import { resolveImage } from "@/utils/images"

const dateFormat = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "Asia/Jakarta" })

/** e.g. "5 Oktober 2026" */
export const formatDate = (date: Date) => dateFormat.format(date)

/** Minutes to read at ~200 words per minute, never less than 1. */
export const readingMinutes = (body = "") =>
  Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200))

/** The cover photo as an astro:assets source; render it with <Photo>. */
export const articleImage = (entry: CollectionEntry<"artikel">) => resolveImage(entry.data.image)

/** Newest first. */
export const byNewest = (a: CollectionEntry<"artikel">, b: CollectionEntry<"artikel">) =>
  b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf()
