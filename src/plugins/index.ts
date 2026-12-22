import type { RehypePlugins, RemarkPlugins } from "@astrojs/markdown-remark";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkToc from "remark-toc";
import { rehypeCallouts } from "./rehype-callouts.ts";
import { rehypeTableWrap } from "./rehype-table-wrap.ts";
import { rehypeTocWrap } from "./rehype-toc-wrap.ts";
import { remarkAnnotatedCode } from "./remark-annotated-code.ts";
import { remarkBlockDirectives, remarkRejectUnknownDirectives } from "./remark-block-directives.ts";
import { remarkDropCap } from "./remark-drop-cap.ts";
import { remarkMermaid } from "./remark-mermaid.ts";
import { remarkTabbedCode } from "./remark-tabbed-code.ts";

export const remarkPlugins: RemarkPlugins = [
	remarkMermaid,
	remarkGfm,
	remarkBlockDirectives,
	remarkTabbedCode,
	remarkDropCap,
	remarkRejectUnknownDirectives,
	remarkAnnotatedCode,
	remarkMath,
	[remarkToc, { heading: "Table of Contents", maxDepth: 3 }],
];

export const rehypePlugins: RehypePlugins = [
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
];
