import type { Root } from "mdast";
import { visit } from "unist-util-visit";
import { element, text, verbatim } from "./element.ts";

export const remarkMermaid = () => (tree: Root) => {
	visit(tree, "code", (node, index, parent) => {
		if (node.lang !== "mermaid" || parent === undefined || index === undefined) return;
		parent.children[index] = element("div", { class: "mermaid" }, [
			element("p", {}, [text("Loading graph...")]),
			verbatim("pre", { class: "mermaid-src" }, node.value),
		]);
	});
};
