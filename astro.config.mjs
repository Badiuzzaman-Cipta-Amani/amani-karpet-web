import sitemap from "@astrojs/sitemap"
import vue from "@astrojs/vue"
import tailwindcss from "@tailwindcss/vite"
import robotsTxt from "astro-robots-txt"
// @ts-check
import { defineConfig, fontProviders } from "astro/config"

// https://astro.build/config
export default defineConfig({
  site: "https://amanikarpet.net",
  // Retired articles point to the closest live page so old links keep working.
  redirects: {
    "/artikel/bahan-karpet-dan-cara-merawatnya": "/artikel/cara-mencuci-karpet/",
    "/artikel/jenis-jenis-karpet": "/artikel/cara-mencuci-karpet/",
    "/artikel/karpet-tungau-debu-dan-alergi": "/artikel/seberapa-sering-karpet-harus-dicuci/",
    "/artikel/kenapa-cuci-karpet-di-amani": "/tentang-kami/",
    // The partnership page folded into a section on the home page.
    "/kemitraan": "/#kemitraan",
  },
  // Partytown is not registered: no script on the site is marked
  // type="text/partytown", and its service-worker sandbox cost every page a
  // 150-350 ms long task. Re-add it alongside the first script that needs it.
  integrations: [vue(), sitemap(), robotsTxt()],
  // Unsplash photos are downloaded and resized at build time, so pages serve
  // them from this site in the size each layout needs.
  image: {
    domains: ["images.unsplash.com"],
    service: {
      entrypoint: "astro/assets/services/sharp",
      // Quality 72 is visually indistinguishable from 80 at these display
      // sizes and roughly a third smaller; effort 5 compresses a little harder.
      config: { webp: { quality: 72, effort: 5 } },
    },
  },
  // Self-hosted at build time: no render-blocking request to Google Fonts, and
  // a metric-matched fallback keeps the text from shifting when it swaps in.
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Plus Jakarta Sans",
      cssVariable: "--font-jakarta",
      weights: [400, 500, 600, 700, 800],
      // Upright only: nothing on the site is italic, and the default would
      // add (and preload) a second ~29 KB file.
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Segoe UI", "sans-serif"],
    },
  ],
  build: {
    // The Tailwind bundle is ~8 KB gzipped; inlining it saves a
    // render-blocking round trip on every page.
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": "/src",
      },
    },
  },
})
