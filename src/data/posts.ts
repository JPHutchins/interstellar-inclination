import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { getCollection, type CollectionEntry } from "astro:content";
import { root } from "astro:config/server";
import readingTime from "reading-time";

export type Post = CollectionEntry<"published">["data"] & {
	readonly kind: "published" | "draft";
	readonly slug: string;
	readonly readMinutes: number;
	readonly entry: CollectionEntry<"published"> | ArticleDraft;
};

export const publishedPosts = async (): Promise<readonly Post[]> =>
	(await getCollection("published"))
		.map((entry) => toPost("published", entry.id, entry))
		.toSorted(newestFirst);

export const draftPosts = async (): Promise<readonly Post[]> =>
	(await getCollection("drafts"))
		.filter(isArticleDraft)
		.map((entry) => toPost("draft", obfuscatedPath(entry), entry))
		.toSorted(newestFirst);

export const allPosts = async (): Promise<readonly Post[]> =>
	[...(await publishedPosts()), ...(await draftPosts())].toSorted(newestFirst);

export const listedPosts = import.meta.env.DEV ? allPosts : publishedPosts;

type ArticleDraft = CollectionEntry<"drafts"> & { data: CollectionEntry<"published">["data"] };

const isArticleDraft = (entry: CollectionEntry<"drafts">): entry is ArticleDraft =>
	"title" in entry.data;

const toPost = (kind: Post["kind"], slug: string, entry: Post["entry"]): Post => ({
	...entry.data,
	kind,
	slug,
	readMinutes: Math.max(1, Math.ceil(readingTime(entry.body ?? "").minutes)),
	entry,
});

const newestFirst = (a: Post, b: Post): number => b.date.valueOf() - a.date.valueOf();

const obfuscatedPath = ({ id, filePath }: ArticleDraft): string => {
	if (filePath === undefined) throw new Error(`Draft "${id}" was not loaded from a file`);
	const absolutePath = fileURLToPath(new URL(filePath, root));
	return `draft-${createHash("sha256").update(absolutePath).digest("hex")}`;
};
