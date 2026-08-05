import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://mnkuroda.github.io",
  base: "/astro",
  outDir: "../astro",
  build: {
    format: "directory",
  },
});
