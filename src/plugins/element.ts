import type {} from "mdast-util-to-hast";
import type { Properties } from "hast";
import type { Code, Nodes, RootContent } from "mdast";
import type { ContainerDirective } from "mdast-util-directive";

export const element = (
	hName: string,
	hProperties: Properties,
	children: readonly RootContent[],
): ContainerDirective => ({
	type: "containerDirective",
	name: hName,
	data: { hName, hProperties },
	children: children as ContainerDirective["children"],
});

export const verbatim = (hName: string, hProperties: Properties, value: string): RootContent => ({
	...element(hName, hProperties, []),
	data: { hName, hProperties, hChildren: [{ type: "text", value }] },
});

export const text = (value: string): RootContent => ({ type: "text", value });

export const isCode = (node: Nodes): node is Code => node.type === "code";

export const metaAttribute = ({ meta }: Code, name: string): string | undefined =>
	meta?.match(new RegExp(`(?:^|\\s)${name}="([^"]+)"`))?.[1];
