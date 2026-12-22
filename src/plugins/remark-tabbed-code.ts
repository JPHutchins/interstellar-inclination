import type { Code, Root } from "mdast";
import type { VFile } from "vfile";
import { visit } from "unist-util-visit";
import { element, isCode, metaAttribute, text } from "./element.ts";

export const remarkTabbedCode = () => (tree: Root, file: VFile) => {
	visit(tree, "containerDirective", (node) => {
		if (node.name !== "tabbed-code") return;
		const tabs = node.children.filter(isCode);
		if (tabs.length === 0) file.fail("tabbed-code needs at least one code block", node);
		Object.assign(
			node,
			element("div", { class: "tabbed-code-container" }, [
				element("div", { class: "tab-buttons" }, tabs.map(tabButton)),
				element("div", { class: "tab-content" }, tabs.map(tabPane)),
			]),
		);
	});
};

// Parse meta for tab label: ```javascript tab="React"
const tabButton = (code: Code, index: number) =>
	element("button", { type: "button", class: withActive("tab-button", index) }, [
		text(metaAttribute(code, "tab") ?? code.lang ?? "Code"),
	]);

const tabPane = (code: Code, index: number) =>
	element("div", { class: withActive("tab-pane", index) }, [code]);

const withActive = (className: string, index: number): string =>
	index === 0 ? `${className} active` : className;
