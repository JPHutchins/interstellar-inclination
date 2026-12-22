import type { Root } from "hast";
import { SKIP, visit } from "unist-util-visit";

export const rehypeTocWrap = () => (tree: Root) => {
	visit(tree, "element", (node, index, parent) => {
		if (
			node.properties.id !== "table-of-contents" ||
			parent === undefined ||
			index === undefined
		)
			return;

		const listIndex = parent.children.findIndex(
			(sibling, i) => i > index && sibling.type === "element",
		);
		const list = parent.children[listIndex];
		if (list?.type !== "element" || list.tagName !== "ul") return;

		parent.children.splice(index, listIndex - index + 1, {
			type: "element",
			tagName: "nav",
			properties: { class: "toc" },
			children: [node, list],
		});
		return SKIP;
	});
};
