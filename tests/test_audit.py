from pathlib import Path
lazy from collections.abc import Mapping

import pytest

from crumpled_paper.audit import (
	DraftLeak,
	Finding,
	MalformedLink,
	MissingAnchor,
	MissingTarget,
	audit,
	main,
)

DRAFT = f"draft-{'0' * 64}"
HOME = Path("index.html")


def built_site(root: Path, files: Mapping[str, str]) -> Path:
	for name, content in {"index.html": "", **files}.items():
		(root / name).parent.mkdir(parents=True, exist_ok=True)
		(root / name).write_text(content, encoding="utf-8")
	return root


@pytest.mark.parametrize(
	"link",
	[
		"/a-post",
		"/a-post/",
		"a-post/#caf%C3%A9",
		"#top",
		"#here",
		"/style.css?v=1",
		"https://www.crumpledpaper.tech/a-post",
		"https://example.com/not-ours",
		"mailto:someone@example.com",
	],
)
def test_working_and_external_links_are_accepted(tmp_path: Path, link: str) -> None:
	site = built_site(
		tmp_path,
		{
			"index.html": f'<a id="here" href="{link}"></a>',
			"a-post/index.html": '<h2 id="café"></h2>',
			"style.css": "",
		},
	)
	assert tuple(audit(site)) == ()


@pytest.mark.parametrize(
	("html", "finding"),
	[
		('<a href="/gone">', MissingTarget(HOME, "/gone")),
		('<img src="gone.png"/>', MissingTarget(HOME, "gone.png")),
		(
			'<meta content="https://www.crumpledpaper.tech/gone.png">',
			MissingTarget(HOME, "https://www.crumpledpaper.tech/gone.png"),
		),
		('<a href="#gone">', MissingAnchor(HOME, "#gone")),
		('<a href="https://[TODO]">', MalformedLink(HOME, "https://[TODO]")),
		(f"<p>{DRAFT}</p>", DraftLeak(HOME, DRAFT)),
	],
)
def test_each_kind_of_problem_blocks_publishing(
	tmp_path: Path, html: str, finding: Finding
) -> None:
	site = built_site(tmp_path, {"index.html": html})
	assert tuple(audit(site)) == (finding,)
	assert main(site) == 1


@pytest.mark.parametrize("name", ["rss.xml", "sitemap-0.xml", "_astro/bundle.js", "a/index.html"])
def test_drafts_must_not_leak_into_any_public_file(tmp_path: Path, name: str) -> None:
	site = built_site(tmp_path, {name: f"<p>{DRAFT}</p>", f"{DRAFT}/index.html": ""})
	assert tuple(audit(site)) == (DraftLeak(Path(name), DRAFT),)


@pytest.mark.parametrize("text", ["a-post.", "(a-post)", "a-post&quot;}"])
def test_a_url_in_running_text_is_not_a_link(tmp_path: Path, text: str) -> None:
	url = f"https://www.crumpledpaper.tech/{text}"
	site = built_site(
		tmp_path,
		{
			"index.html": f'<p data-json="{{&quot;url&quot;:&quot;{url}">See {url}</p>',
			"rss.xml": f"<item><description>See {url.replace('&quot;', '')}</description></item>",
		},
	)
	assert tuple(audit(site)) == ()


@pytest.mark.parametrize(
	"reply",
	[
		'<a href="https://www.crumpledpaper.tech/typo">',
		'<a href="/gone"></a><ol><li><img src="gone.png"></li></ol>',
		'<a href="https://[oops">',
		'<img alt="</section><img src=/gone.png>">',
		DRAFT,
	],
)
def test_a_reply_cannot_stop_the_site_from_being_published(tmp_path: Path, reply: str) -> None:
	html = f'<section class="webmentions" data-third-party aria-label="x">{reply}</section>'
	site = built_site(tmp_path, {"index.html": f'{html}<a href="/mine">'})
	assert tuple(audit(site)) == (MissingTarget(HOME, "/mine"),)


def test_the_feeds_must_link_to_pages_that_exist(tmp_path: Path) -> None:
	url = "https://www.crumpledpaper.tech/gone"
	site = built_site(tmp_path, {"rss.xml": f"<link>{url}</link>"})
	assert tuple(audit(site)) == (MissingTarget(Path("rss.xml"), url),)


def test_a_draft_may_have_broken_links_while_it_is_being_written(
	tmp_path: Path, capsys: pytest.CaptureFixture[str]
) -> None:
	site = built_site(
		tmp_path, {f"{DRAFT}/index.html": f'<link href="/{DRAFT}/"><a href="/unwritten">'}
	)
	assert main(site) == 0
	assert capsys.readouterr().out.startswith("warning: ")


def test_a_directory_without_a_site_is_an_error(tmp_path: Path) -> None:
	with pytest.raises(FileNotFoundError):
		tuple(audit(tmp_path))
