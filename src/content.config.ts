import { dirname } from "node:path";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { article } from "./data/article";

const postsIn = (base: string) =>
	glob({
		base,
		pattern: "[0-9]*/post.{md,mdx}",
		generateId: ({ entry }) => dirname(entry),
	});

const noteWithoutFrontmatter = z.strictObject({});

export const collections = {
	published: defineCollection({ loader: postsIn("./src/content"), schema: article }),
	drafts: defineCollection({
		loader: postsIn("./src/content/drafts"),
		schema: z.union([article, noteWithoutFrontmatter]),
	}),
};
