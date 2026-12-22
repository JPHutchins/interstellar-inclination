import type { Root } from "hast";
import { SKIP, visit } from "unist-util-visit";

export const rehypeTableWrap = () => (tree: Root) => {
	visit(tree, "element", (node, index, parent) => {
		if (node.tagName !== "table" || parent === undefined || index === undefined) return;
		parent.children[index] = {
			type: "element",
			tagName: "div",
			properties: {
				class: "table-wrapper",
				role: "region",
				tabindex: 0,
				"aria-label": "Table, scroll horizontally to see more",
			},
			children: [node],
		};
		return SKIP;
	});
};
