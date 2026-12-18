import type { ImageMetadata } from "astro"
import { getImage } from "astro:assets"

/**
 * Every photo in src/assets/images, keyed by its path from the project root
 * ("/src/assets/images/x.webp"). Data files (services.json, article front
 * matter) refer to local photos by that path, since JSON cannot import.
 */
const localImages = import.meta.glob<ImageMetadata>(
  "/src/assets/images/*.{webp,jpg,jpeg,png}",
  { eager: true, import: "default" },
)

/** What astro:assets <Image src> accepts: a local import or a remote URL. */
export type ImageSource = ImageMetadata | string

/**
 * Turns an image reference from a data file into something <Image> can
 * optimise. Local paths resolve to the imported file. Unsplash URLs get a
 * 1920px JPEG as the source, so the build downloads a reasonable original
 * instead of the full-size upload, and Astro resizes it from there.
 */
export function resolveImage(src: string): ImageSource {
  if (src.startsWith("/src/")) {
    const image = localImages[src]
    if (!image) throw new Error(`Image not found in src/assets/images: ${src}`)
    return image
  }
  if (src.startsWith("https://images.unsplash.com/")) {
    return `${src}?w=1920&q=85&fm=jpg&fit=max`
  }
  return src
}

/**
 * A 1200x630 JPEG for Open Graph and Twitter cards: the size social sites
 * crop to, in a format every crawler reads. Returns a root-relative URL.
 */
export async function ogImage(src: ImageSource): Promise<string> {
  const image = await getImage({
    src,
    width: 1200,
    height: 630,
    fit: "cover",
    format: "jpeg",
    quality: 80,
    ...(typeof src === "string" ? { inferSize: true } : {}),
  })
  return image.src
}

/** ogImage for an image reference from a data file, as an absolute URL. */
export async function shareImageUrl(src: string, site: URL | undefined): Promise<string> {
  return new URL(await ogImage(resolveImage(src)), site).href
}
