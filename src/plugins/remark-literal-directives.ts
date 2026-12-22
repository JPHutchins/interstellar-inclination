import type { Nodes, Parents, PhrasingContent, Root } from "mdast";
import type { TextDirective } from "mdast-util-directive";
import type { VFile } from "vfile";
import { visit } from "unist-util-visit";

/** Keeps colons in prose as prose, and rejects block directives that no plugin handled. */
export const remarkLiteralDirectives = () => (tree: Root, file: VFile) => {
	visit(tree, (node) => {
		if (node.type === "containerDirective" || node.type === "leafDirective") {
			file.fail(`Unknown directive "${node.name}"`, node);
		}
	});
	visit(tree, isParentOfTextDirective, (parent) => {
		parent.children = parent.children
			.map((child) => (isTextDirective(child) ? asWritten(child, file) : child))
			.reduce<PhrasingContent[]>(joinAdjacentText, []);
	});
};

type PhrasingParent = Parents & { children: PhrasingContent[] };

const isTextDirective = (node: Nodes): node is TextDirective => node.type === "textDirective";

const isParentOfTextDirective = (node: Nodes): node is PhrasingParent =>
	"children" in node && node.children.some(isTextDirective);

const asWritten = ({ position }: TextDirective, file: VFile): PhrasingContent => ({
	type: "text",
	value: String(file).slice(position?.start.offset, position?.end.offset),
});

const joinAdjacentText = (
	joined: readonly PhrasingContent[],
	next: PhrasingContent,
): PhrasingContent[] => {
	const previous = joined.at(-1);
	return previous?.type === "text" && next.type === "text"
		? [...joined.slice(0, -1), { type: "text", value: previous.value + next.value }]
		: [...joined, next];
};
