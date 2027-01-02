import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://leaves.ph",
  integrations: [sitemap()],
  output: "static",
  vite: {
    ssr: {
      noExternal: ["maplibre-gl"],
    },
  },
});
