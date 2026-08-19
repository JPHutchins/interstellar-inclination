import type { RemarkPlugin } from "@astrojs/markdown-remark";
import { visit } from "unist-util-visit";
import { Node } from "unist";
import { unified } from "unified";
import remarkParse from "remark-parse";
import { toHast } from "mdast-util-to-hast";
import { toHtml } from "hast-util-to-html";
import type { Paragraph, Root } from "mdast";

interface Parent extends Node {
	children: Node[];
}

interface CodeNode extends Node {
	type: "code";
	lang: string | null | undefined;
	value: string;
	meta: string | null | undefined;
}

interface HtmlNode extends Node {
	type: "html";
	value: string;
}

const matchMeta = (meta: string | null | undefined, attr: string): string | null => {
	if (!meta) {
		return null;
	}
	const match = meta.match(new RegExp(`${attr}="([^"]*)"`));
	return match?.[1] || null;
};

const stripMeta = (meta: string | null | undefined): string | null => {
	if (!meta) {
		return null;
	}
	const stripped = meta.replace(/(?:^|\s)(?:header|footer|class)="[^"]*"/g, " ").trim();
	return stripped === "" ? null : stripped;
};

const renderInline = (text: string): string => {
	const root = unified().use(remarkParse, { fragment: true }).parse(text) as Root;
	const children =
		root.children.length === 1 && root.children[0].type === "paragraph"
			? (root.children[0] as Paragraph).children
			: root.children;
	return toHtml(toHast({ type: "root", children } as Root, { allowDangerousHtml: true }), {
		allowDangerousHtml: true,
	});
};

export const remarkAnnotatedCode: RemarkPlugin<[]> = () => (tree) => {
	visit(tree, "code", (node: CodeNode, index: number | null, parent: Parent | null) => {
		if (parent === null || index === null) {
			return;
		}

		const header = matchMeta(node.meta, "header");
		const footer = matchMeta(node.meta, "footer");
		const classAttr = matchMeta(node.meta, "class");

		if (header === null && footer === null && classAttr === null) {
			return;
		}

		const classes =
			classAttr === null ? "" : ` ${(classAttr.match(/[A-Za-z0-9_-]+/g) ?? []).join(" ")}`;

		const parts: Node[] = [
			{ type: "html", value: `<div class="annotated-code${classes}">` } as HtmlNode,
		];
		if (header !== null) {
			parts.push({
				type: "html",
				value: `<div class="code-header">${renderInline(header)}</div>`,
			} as HtmlNode);
		}
		parts.push(node);
		if (footer !== null) {
			parts.push({
				type: "html",
				value: `<div class="code-footer">${renderInline(footer)}</div>`,
			} as HtmlNode);
		}
		parts.push({ type: "html", value: `</div>` } as HtmlNode);

		node.meta = stripMeta(node.meta);
		parent.children.splice(index, 1, ...parts);
	});
};
