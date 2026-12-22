import type {} from "mdast-util-to-hast";
import type { Root, Text } from "mdast";
import type { TextDirective } from "mdast-util-directive";
import type { VFile } from "vfile";
import { visit } from "unist-util-visit";

/** Keeps colons in prose as prose, and rejects block directives that no plugin handled. */
export const remarkLiteralDirectives = () => (tree: Root, file: VFile) => {
	visit(tree, (node, index, parent) => {
		switch (node.type) {
			case "textDirective":
				if (parent !== undefined && index !== undefined)
					parent.children[index] = asWritten(node, file);
				return;
			case "leafDirective":
			case "containerDirective":
				if (node.data?.hName === undefined)
					file.fail(`Unknown directive "${node.name}"`, node);
				return;
			default:
				return;
		}
	});
};

const asWritten = ({ position }: TextDirective, file: VFile): Text => ({
	type: "text",
	value: String(file).slice(position?.start.offset, position?.end.offset),
});
