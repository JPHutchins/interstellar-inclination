import type {} from "mdast-util-to-hast";
import type { Root } from "mdast";
import type {} from "remark-parse";
import type { Processor } from "unified";
import type { VFile } from "vfile";
import { directiveFromMarkdown } from "mdast-util-directive";
import { directive } from "micromark-extension-directive";
import { visit } from "unist-util-visit";

export function remarkBlockDirectives(this: Processor) {
	const { flow = {} } = directive();
	const data = this.data();
	data.micromarkExtensions = [...(data.micromarkExtensions ?? []), { flow }];
	data.fromMarkdownExtensions = [...(data.fromMarkdownExtensions ?? []), directiveFromMarkdown()];
}

export const remarkRejectUnknownDirectives = () => (tree: Root, file: VFile) => {
	visit(tree, ["containerDirective", "leafDirective"], (node) => {
		if ("name" in node && node.data?.hName === undefined)
			file.fail(`Unknown directive "${node.name}"`, node);
	});
	visit(tree, "text", (node) => {
		const malformed = /^:::.*/m.exec(node.value)?.[0];
		if (malformed !== undefined) file.fail(`Malformed directive "${malformed}"`, node);
	});
};
