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
import sitemap from "@astrojs/sitemap";
import { rehypeCallouts } from "./src/plugins/rehype-callouts.ts";
import { rehypeTableWrap } from "./src/plugins/rehype-table-wrap.ts";
import { rehypeTocWrap } from "./src/plugins/rehype-toc-wrap.ts";
import { remarkMermaid } from "./src/plugins/remark-mermaid.ts";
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
				!page.includes("/draft-") &&
				!page.endsWith("/rss.xml") &&
				!page.endsWith("/atom.xml"),
		}),
	],
	markdown: {
		processor: unified({
			remarkPlugins: [
				remarkMermaid,
				remarkGfm,
				remarkDirective,
				remarkTabbedCode,
				remarkLiteralDirectives,
				remarkAnnotatedCode,
				remarkMath,
				[remarkToc, { heading: "Table of Contents", maxDepth: 3 }],
			],
			rehypePlugins: [
				rehypeCallouts,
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
