import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import { rehypePlugins, remarkPlugins } from "./src/plugins/index.ts";

// https://astro.build/config
export default defineConfig({
	site: "https://www.crumpledpaper.tech",
	compressHTML: true,
	integrations: [
		// extendMarkdownConfig inherits the remark/rehype plugins from `markdown`
		// below, but with custom rehypePlugins present the MDX pipeline drops
		// Astro's default Shiki step — so set syntaxHighlight explicitly, or .mdx
		// code fences render unhighlighted (plain <pre>) while .md ones don't.
		mdx({ extendMarkdownConfig: true, syntaxHighlight: "shiki" }),
		sitemap({
			filter: (page) =>
				!page.includes("/draft-") &&
				!page.endsWith("/rss.xml") &&
				!page.endsWith("/atom.xml"),
		}),
	],
	markdown: {
		processor: unified({ remarkPlugins, rehypePlugins }),
	},
});
