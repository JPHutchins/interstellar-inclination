import type { Element, ElementContent, Root } from "hast";
import { SKIP, visit } from "unist-util-visit";

const ASIDES = ["note", "tip", "important", "warning", "caution"] as const;
const QUOTES = ["quote", "pull-quote"] as const;

type AsideKind = (typeof ASIDES)[number];
type Kind = AsideKind | (typeof QUOTES)[number];

const MARKER = new RegExp(`^\\[!(${[...ASIDES, ...QUOTES].join("|")})\\]\\s*`, "i");

export const rehypeCallouts = () => (tree: Root) => {
	visit(tree, "element", (node, index, parent) => {
		if (node.tagName !== "blockquote" || parent === undefined || index === undefined) return;
		parent.children[index] = callout(node);
		return SKIP;
	});
};

const callout = (blockquote: Element): Element => {
	const marked = blockquote.children.findIndex((child) => markerOf(child) !== undefined);
	const kind = markerOf(blockquote.children[marked]);
	if (kind === undefined) return element("blockquote", "quote", blockquote.children);

	const before = blockquote.children.slice(0, marked);
	const firstLine = withoutMarker(blockquote.children[marked] as Element);
	const after = blockquote.children.slice(marked + 1);
	const children = [...before, ...(firstLine.children.length > 0 ? [firstLine] : []), ...after];

	switch (kind) {
		case "quote":
			return element("blockquote", "quote marked", children);
		case "pull-quote":
			return element("aside", "pull-quote", children);
		case "note":
		case "tip":
		case "important":
		case "warning":
		case "caution":
			return element(
				"aside",
				`aside ${kind}`,
				children.map((child) => (child === firstLine ? titled(firstLine) : child)),
			);
	}
};

const markerOf = (node: ElementContent | undefined): Kind | undefined => {
	if (node?.type !== "element" || node.tagName !== "p") return undefined;
	const [first] = node.children;
	return first?.type === "text"
		? (first.value.match(MARKER)?.[1]?.toLowerCase() as Kind | undefined)
		: undefined;
};

const withoutMarker = (paragraph: Element): Element => {
	const [first, ...rest] = paragraph.children;
	const value = first?.type === "text" ? first.value.replace(MARKER, "") : "";
	return {
		...paragraph,
		children: value.trim() === "" ? rest : [{ type: "text", value }, ...rest],
	};
};

// Whatever remains on the marker's line becomes the title
const titled = (paragraph: Element): Element => ({
	...paragraph,
	properties: { ...paragraph.properties, class: "aside-title" },
});

const element = (
	tagName: string,
	className: string,
	children: ElementContent[],
): Element => ({
	type: "element",
	tagName,
	properties: { class: className },
	children,
});
