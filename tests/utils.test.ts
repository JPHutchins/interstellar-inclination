import assert from "node:assert/strict";
import { suite, test } from "node:test";
import { normalizeUrl } from "../src/utils/normalize-url.ts";
import { formatRatio, ratioColor } from "../src/utils/ratio.ts";
import { sanitizeWebmentionHtml } from "../src/utils/sanitize-webmention.ts";
import { requireSite } from "../src/utils/site-url.ts";

suite("normalizeUrl", () => {
	for (const variant of [
		"https://www.crumpledpaper.tech/a-post",
		"https://www.crumpledpaper.tech/a-post/",
		"http://crumpledpaper.tech/a-post",
		"https://crumpledpaper.tech:443/a-post?utm_source=x#top",
	])
		test(variant, () => {
			assert.equal(normalizeUrl(variant), "https://crumpledpaper.tech/a-post");
		});

	test("leaves what is not a URL alone", () => {
		assert.equal(normalizeUrl("a-post"), "a-post");
	});
});

suite("ratio", () => {
	for (const [ratio, expected] of [
		[null, "—"],
		[0.5, "0.50×"],
		[1, "1.00×"],
		[1.25, "1.3×"],
		[12.4, "12×"],
	] as const)
		test(`${String(ratio)} is shown as ${expected}`, () => {
			assert.equal(formatRatio(ratio), expected);
		});

	test("only better and worse are colored", () => {
		assert.equal(ratioColor(null), "");
		assert.equal(ratioColor(1), "");
		assert.match(ratioColor(0.5), /^rgba\(80,170,110,/);
		assert.match(ratioColor(2), /^rgba\(210,80,80,/);
	});
});

suite("sanitizeWebmentionHtml", () => {
	for (const [name, dirty, clean] of [
		["scripts are dropped", "<p>hi<script>alert(1)</script></p>", "<p>hi</p>"],
		["event handlers are dropped", '<p onclick="x()">hi</p>', "<p>hi</p>"],
		["images are dropped", 'hi<img src="x" onerror="x()">', "hi"],
		[
			"javascript: links lose their target",
			'<a href="javascript:x()">hi</a>',
			'<a rel="nofollow ugc noopener">hi</a>',
		],
		[
			"links are marked as user content",
			'<a href="https://a.example" rel="me">hi</a>',
			'<a href="https://a.example" rel="nofollow ugc noopener">hi</a>',
		],
	] as const)
		test(name, () => {
			assert.equal(sanitizeWebmentionHtml(dirty), clean);
		});
});

test("requireSite rejects a config without a site", () => {
	assert.throws(() => requireSite(undefined), /must be set/);
});
