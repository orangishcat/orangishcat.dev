// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import remarkObsidianImages, {
  rehypeImagesAvif,
} from "./src/plugins/remark-obsidian-images.mjs";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { execSync } from "node:child_process";

// @ts-ignore
const git = (args) => {
  try {
    return execSync(`git ${args}`, { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
};

const commitMessage =
  git("log -1 --pretty=%s") || process.env.COMMIT_MESSAGE || "dev";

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
    define: {
      __COMMIT_MESSAGE__: JSON.stringify(commitMessage),
      __COMMIT_SHA__: JSON.stringify(git("rev-parse --short HEAD")),
    },
  },
});
