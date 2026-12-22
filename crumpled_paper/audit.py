import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from typing import Final, NamedTuple
from urllib.parse import SplitResult, unquote, urljoin, urlsplit
from xml.etree import ElementTree as ET
lazy from collections.abc import Iterator, Mapping

SITE: Final = "https://www.crumpledpaper.tech"
DRAFT_URL: Final = re.compile(r"draft-[0-9a-f]{64}")
SITE_URL: Final = re.compile(rf"{re.escape(SITE)}\S*")
TAG: Final = r'<(?:[^>"]|"[^"]*")*>'
THIRD_PARTY: Final = re.compile(
	rf"<section\b[^>]*\sdata-third-party\b[^>]*>(?:{TAG}|[^<])*?</section>"
)
TEXT_SUFFIXES: Final = frozenset({".html", ".xml", ".js", ".json", ".txt"})


class DraftLeak(NamedTuple):
	file: Path
	draft: str


class MalformedLink(NamedTuple):
	file: Path
	link: str


class MissingTarget(NamedTuple):
	file: Path
	link: str


class MissingAnchor(NamedTuple):
	file: Path
	link: str


type BrokenLink = MalformedLink | MissingTarget | MissingAnchor
type Finding = DraftLeak | BrokenLink


class Page(NamedTuple):
	links: frozenset[str]
	anchors: frozenset[str]


def main(site: Path) -> int:
	findings = tuple(audit(site))
	blocking = tuple(finding for finding in findings if not is_draft(finding.file))
	sys.stdout.writelines(
		f"{'error' if finding in blocking else 'warning'}: {describe(finding)}\n"
		for finding in findings
	)
	return 1 if blocking else 0


def audit(site: Path) -> Iterator[Finding]:
	files = {
		file.relative_to(site): without_third_party(file.read_text(encoding="utf-8"))
		for file in sorted(site.rglob("*"))
		if file.suffix in TEXT_SUFFIXES
	}
	if Path("index.html") not in files:
		raise FileNotFoundError(f"{site} does not hold a built site")
	yield from draft_leaks(files)
	yield from broken_links(
		site,
		pages={
			**{file: html_page(text) for file, text in files.items() if file.suffix == ".html"},
			**{file: xml_page(text) for file, text in files.items() if file.suffix == ".xml"},
		},
	)


def without_third_party(content: str) -> str:
	return THIRD_PARTY.sub("", content)


def is_draft(file: Path) -> bool:
	return DRAFT_URL.fullmatch(file.parts[0]) is not None


def draft_leaks(files: Mapping[Path, str]) -> Iterator[DraftLeak]:
	return (
		DraftLeak(file, draft)
		for file, content in files.items()
		if not is_draft(file)
		for draft in sorted(set(DRAFT_URL.findall(content)))
	)


def broken_links(site: Path, pages: Mapping[Path, Page]) -> Iterator[BrokenLink]:
	return (
		problem
		for file, page in pages.items()
		for link in sorted(page.links)
		if (problem := problem_with(link, file, site, pages)) is not None
	)


def problem_with(
	link: str, file: Path, site: Path, pages: Mapping[Path, Page]
) -> BrokenLink | None:
	url = resolved(link, file)
	if url is None:
		return MalformedLink(file, link)
	if f"{url.scheme}://{url.netloc}" != SITE:
		return None
	target = served_file(site, url)
	if not (site / target).is_file():
		return MissingTarget(file, link)
	if target in pages and not has_anchor(pages[target], unquote(url.fragment)):
		return MissingAnchor(file, link)
	return None


def resolved(link: str, file: Path) -> SplitResult | None:
	try:
		return urlsplit(urljoin(url_of(file), link))
	except ValueError:
		return None


def has_anchor(page: Page, fragment: str) -> bool:
	return fragment in {"", "top"} or fragment in page.anchors


def url_of(file: Path) -> str:
	return f"{SITE}/{file.as_posix().removesuffix('index.html')}"


def served_file(site: Path, url: SplitResult) -> Path:
	path = Path(unquote(url.path).strip("/"))
	return path / "index.html" if (site / path).is_dir() else path


def describe(finding: Finding) -> str:
	match finding:
		case DraftLeak(file, draft):
			return f"{file} reveals the private URL of {draft}"
		case MalformedLink(file, link):
			return f"{file} links to {link}, which is not a valid URL"
		case MissingTarget(file, link):
			return f"{file} links to {link}, which does not exist"
		case MissingAnchor(file, link):
			return f"{file} links to {link}, but that page has no such anchor"


def html_page(content: str) -> Page:
	parser = _PageParser()
	parser.feed(content)
	return Page(links=frozenset(parser.links), anchors=frozenset(parser.anchors))


def xml_page(content: str) -> Page:
	elements = tuple(ET.fromstring(content).iter())
	return Page(
		links=frozenset(
			(
				*(element.attrib["href"] for element in elements if "href" in element.attrib),
				*(
					element.text
					for element in elements
					if element.text and is_site_url(element.text)
				),
			)
		),
		anchors=frozenset(),
	)


def is_site_url(value: str) -> bool:
	return SITE_URL.fullmatch(value) is not None


class _PageParser(HTMLParser):
	def __init__(self) -> None:
		super().__init__()
		self.links: list[str] = []
		self.anchors: list[str] = []

	def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
		for name, value in attrs:
			match name, value:
				case (("href" | "src"), str(link)):
					self.links.append(link)
				case "content", str(link) if is_site_url(link):
					self.links.append(link)
				case "id", str(anchor):
					self.anchors.append(anchor)
				case _:
					pass


if __name__ == "__main__":
	sys.exit(main(Path(sys.argv[1])))
