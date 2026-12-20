// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://juanmalmada.com",
  trailingSlash: "ignore",
  build: { format: "directory" },
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (pagina) => !pagina.includes("/404") })], // sitemap-index.xml con la home; la 404 no entra
});
