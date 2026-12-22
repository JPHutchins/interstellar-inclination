import { z } from "astro/zod";

const tag = z.string().trim().min(1);

export const article = z.strictObject({
	title: z.string().min(1),
	author: z.string().min(1),
	date: z.date(),
	preview: z.string().min(1),
	tags: z
		.array(tag)
		.default([])
		.transform((tags) => [...new Set(tags)]),
	icon: z.string().startsWith("/").optional(),
	emoji: z.emoji().optional(),
	comments: z.boolean().default(true),
});
