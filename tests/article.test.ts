import assert from "node:assert/strict";
import { suite, test } from "node:test";
import { article } from "../src/data/article.ts";

const frontmatter = {
	title: "Title",
	author: "Author",
	date: new Date("2026-06-21"),
	preview: "Preview",
};

suite("article frontmatter", () => {
	test("only the title, author, date and preview are required", () => {
		assert.deepEqual(article.parse(frontmatter), { ...frontmatter, tags: [], comments: true });
	});

	test("repeated tags are dropped", () => {
		assert.deepEqual(article.parse({ ...frontmatter, tags: ["c", "rust", "c"] }).tags, [
			"c",
			"rust",
		]);
	});

	for (const [name, mistake] of [
		["an empty date", { date: null }],
		["a year instead of a date", { date: 2024 }],
		["an empty title", { title: "" }],
		["a relative icon path", { icon: "python.png" }],
		["a misspelled field", { comment: false }],
	] as const)
		test(`${name} is rejected`, () => {
			assert.equal(article.safeParse({ ...frontmatter, ...mistake }).success, false);
		});
});
