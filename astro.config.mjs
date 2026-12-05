// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import remarkObsidianImages, {
  rehypeImagesAvif,
} from "./src/plugins/remark-obsidian-images.mjs";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://orangishcat.dev",
  integrations: [mdx(), sitemap()],
  image: {
    service: {
      entrypoint: "./src/plugins/image-service.mjs",
      config: {
        avif: { quality: 80, effort: 6 },
      },
    },
  },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkObsidianImages],
      rehypePlugins: [rehypeImagesAvif],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
