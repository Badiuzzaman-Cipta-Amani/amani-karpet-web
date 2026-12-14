import partytown from "@astrojs/partytown"
import sitemap from "@astrojs/sitemap"
import vue from "@astrojs/vue"
import tailwindcss from "@tailwindcss/vite"
import robotsTxt from "astro-robots-txt"
// @ts-check
import { defineConfig } from "astro/config"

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
  integrations: [vue(), sitemap(), robotsTxt(), partytown()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": "/src",
      },
    },
  },
})
