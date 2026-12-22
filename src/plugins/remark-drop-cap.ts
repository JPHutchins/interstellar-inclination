import type { Root } from "mdast";
import type { VFile } from "vfile";
import { SKIP, visit } from "unist-util-visit";

export const remarkDropCap = () => (tree: Root, file: VFile) => {
	visit(tree, "containerDirective", (node, index, parent) => {
		if (node.name !== "drop-cap" || parent === undefined || index === undefined) return;
		const [paragraph, ...rest] = node.children;
		if (paragraph?.type !== "paragraph" || rest.length > 0)
			file.fail("drop-cap needs exactly one paragraph", node);
		parent.children[index] = { ...paragraph, data: { hProperties: { class: "drop-cap" } } };
		return SKIP;
	});
};
