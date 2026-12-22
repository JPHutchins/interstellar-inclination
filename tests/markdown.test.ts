import assert from "node:assert/strict";
import { suite, test } from "node:test";
import { unified } from "@astrojs/markdown-remark";
import { rehypePlugins, remarkPlugins } from "../src/plugins/index.ts";

const renderer = await unified({ remarkPlugins, rehypePlugins }).createRenderer({
	syntaxHighlight: false,
});
const render = async (...lines: readonly string[]): Promise<string> =>
	(await renderer.render(lines.join("\n"))).code.replace(/>\n+</g, "><").trim();

suite("callouts", () => {
	for (const kind of ["note", "tip", "important", "warning", "caution"])
		test(`${kind} becomes an aside`, async () => {
			assert.equal(
				await render(`> [!${kind.toUpperCase()}]`, "> Body"),
				`<aside class="aside ${kind}"><p class="aside-title">Body</p></aside>`,
			);
		});

	test("quote is marked and stays a blockquote", async () => {
		assert.equal(
			await render("> [!QUOTE]", "> Words"),
			'<blockquote class="quote marked"><p>Words</p></blockquote>',
		);
	});

	test("pull quote is an aside, because it repeats the article", async () => {
		assert.equal(
			await render("> [!PULL-QUOTE]", "> Words"),
			'<aside class="pull-quote"><p>Words</p></aside>',
		);
	});

	test("a blockquote without a known marker keeps its text", async () => {
		assert.equal(
			await render("> [!UNKNOWN] Words"),
			'<blockquote class="quote"><p>[!UNKNOWN] Words</p></blockquote>',
		);
	});
});

suite("mermaid", () => {
	test("indentation survives, because Mermaid frontmatter is YAML", async () => {
		assert.match(
			await render("```mermaid", "---", "config:", "  theme: dark", "---", "```"),
			/<pre class="mermaid-src">---\nconfig:\n {2}theme: dark\n---<\/pre>/,
		);
	});
});

suite("tabbed code", () => {
	test("the first tab is active and tabs are named by meta, then language", async () => {
		const html = await render(
			":::tabbed-code",
			'```c tab="main.c"',
			"int a;",
			"```",
			"```rust",
			"let a;",
			"```",
			":::",
		);
		assert.match(html, /<button type="button" class="tab-button active">main\.c<\/button>/);
		assert.match(html, /<button type="button" class="tab-button">rust<\/button>/);
		assert.equal(html.match(/class="tab-pane active"/g)?.length, 1);
	});

	test("a group without code fails the build", async () => {
		await assert.rejects(render(":::tabbed-code", "prose", ":::"), /at least one code block/);
	});
});

suite("annotated code", () => {
	test("bars render inline markdown without stray whitespace", async () => {
		const html = await render('```c header="<code>a.c</code>" footer="See [b](/b)."', "```");
		assert.match(html, /<div class="code-header"><code>a\.c<\/code><\/div>/);
		assert.match(html, /<div class="code-footer">See <a href="\/b">b<\/a>\.<\/div>/);
	});

	test("bars work inside a tab", async () => {
		assert.match(
			await render(":::tabbed-code", '```c header="a.c"', "int a;", "```", ":::"),
			/<div class="tab-pane active"><div class="annotated-code"><div class="code-header">a\.c</,
		);
	});
});

suite("drop cap", () => {
	test("the paragraph keeps its inline markdown and gains no wrapper", async () => {
		assert.equal(
			await render(":::drop-cap", "Once _upon_ a time", ":::"),
			'<p class="drop-cap">Once <em>upon</em> a time</p>',
		);
	});

	for (const [name, body] of [
		["nothing", []],
		["two paragraphs", ["One", "", "Two"]],
		["a heading", ["# One"]],
	] as const)
		test(`${name} fails the build`, async () => {
			await assert.rejects(render(":::drop-cap", ...body, ":::"), /exactly one paragraph/);
		});
});

suite("directives", () => {
	for (const prose of ["the year:2024 edition", "a 1:1 match", "std::vector", ":name{a=b}"])
		test(`"${prose}" is prose`, async () => {
			assert.equal(await render(prose), `<p>${prose}</p>`);
		});

	test("a link or footnote may directly follow a colon in prose", async () => {
		assert.equal(await render("9899:2024[b](/b)"), '<p>9899:2024<a href="/b">b</a></p>');
		assert.match(await render("9899:2024[^1]", "", "[^1]: Note"), /^<p>9899:2024<sup><a href/);
	});

	test("a misspelled block directive fails the build", async () => {
		await assert.rejects(render(":::tabbed-cod", ":::"), /Unknown directive "tabbed-cod"/);
	});

	for (const fence of [":::drop-cap:", "::: drop-cap", ":::"])
		test(`"${fence}" in prose fails the build`, async () => {
			await assert.rejects(render("Before", fence, "After"), /Malformed directive ":::/);
		});
});

suite("wrappers", () => {
	test("tables scroll inside a labelled region that the keyboard can reach", async () => {
		assert.match(
			await render("| a |", "| - |", "| b |"),
			/^<div class="table-wrapper" role="region" tabindex="0" aria-label="[^"]+"><table>/,
		);
	});

	test("the table of contents is wrapped with its heading", async () => {
		assert.match(
			await render("## Table of Contents", "", "## First"),
			/^<nav class="toc"><h2 id="table-of-contents".+?<\/ul><\/nav><h2 id="first"/s,
		);
	});
});
