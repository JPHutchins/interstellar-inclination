import type { Code, Root, RootContent } from "mdast";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { SKIP, visit } from "unist-util-visit";
import { element, metaAttribute } from "./element.ts";

export const remarkAnnotatedCode = () => (tree: Root) => {
	visit(tree, "code", (node, index, parent) => {
		if (parent === undefined || index === undefined) return;

		const header = metaAttribute(node, "header");
		const footer = metaAttribute(node, "footer");
		const classes = metaAttribute(node, "class");
		if (header === undefined && footer === undefined && classes === undefined) return;

		parent.children[index] = element("div", { class: wrapperClass(classes) }, [
			...bar("code-header", header),
			{ ...node, meta: withoutAnnotations(node) },
			...bar("code-footer", footer),
		]);
		return SKIP;
	});
};

const wrapperClass = (classes = ""): string =>
	["annotated-code", ...(classes.match(/[A-Za-z0-9_-]+/g) ?? [])].join(" ");

const bar = (className: string, markdown: string | undefined): readonly RootContent[] =>
	markdown === undefined ? [] : [element("div", { class: className }, inlineMarkdown(markdown))];

const inlineMarkdown = (markdown: string): readonly RootContent[] => {
	const { children } = unified().use(remarkParse).parse(markdown);
	const [first] = children;
	return children.length === 1 && first?.type === "paragraph" ? first.children : children;
};

const withoutAnnotations = ({ meta }: Code): string | null =>
	meta?.replace(/(?:^|\s)(?:header|footer|class)="[^"]*"/g, " ").trim() || null;
