// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { unified } from "@astrojs/markdown-remark";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkToc from "remark-toc";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import remarkDirective from "remark-directive";
import rehypeAside from "./src/utils/rehype-aside.ts";
import rehypeTocWrap from "./src/utils/rehype-toc-wrap.ts";
import rehypeTableWrap from "./src/utils/rehype-table-wrap.ts";
import sitemap from "@astrojs/sitemap";
import { mermaid } from "./src/plugins/mermaid";
import { remarkAnnotatedCode } from "./src/plugins/remark-annotated-code.ts";
import { remarkLiteralDirectives } from "./src/plugins/remark-literal-directives.ts";
import { remarkTabbedCode } from "./src/plugins/remark-tabbed-code.ts";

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
				page.search("draft-") === -1 &&
				!page.endsWith("/rss.xml") &&
				!page.endsWith("/atom.xml"),
		}),
	],
	markdown: {
		processor: unified({
			remarkPlugins: [
				mermaid,
				remarkGfm,
				remarkDirective,
				remarkTabbedCode,
				remarkLiteralDirectives,
				remarkAnnotatedCode,
				remarkMath,
				[remarkToc, { heading: "Table of Contents", maxDepth: 3 }],
			],
			gfm: true,
			rehypePlugins: [
				rehypeAside,
				rehypeKatex,
				rehypeSlug,
				[
					rehypeAutolinkHeadings,
					{
						behavior: "prepend",
						content: {
							type: "text",
							value: "#",
						},
						headingProperties: {
							className: ["anchor"],
						},
						properties: {
							className: ["anchor-link"],
						},
					},
				],
				rehypeTocWrap,
				rehypeTableWrap,
			],
		}),
	},
});
