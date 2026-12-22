import os
import sys
from pathlib import Path
from typing import Final, NamedTuple
from xml.etree import ElementTree as ET
lazy from collections.abc import Sequence

import httpx

FEED: Final = "https://www.crumpledpaper.tech/rss.xml"
BRIDGY_FED: Final = "https://fed.brid.gy/"


class Accepted(NamedTuple):
	post: str
	status: int
	body: str


class Rejected(NamedTuple):
	post: str
	status: int
	body: str


class Unreachable(NamedTuple):
	post: str
	error: str


type Outcome = Accepted | Rejected | Unreachable


def main() -> int:
	with httpx.Client(timeout=30) as client:
		outcomes = tuple(
			federate(client, post) for post in posts_in(client.get(FEED).raise_for_status().text)
		)
	sys.stdout.write(log(outcomes))
	if summary_file := os.environ.get("GITHUB_STEP_SUMMARY"):
		with Path(summary_file).open("a", encoding="utf-8") as file:
			file.write(summary(outcomes))
	return 0 if all(isinstance(outcome, Accepted) for outcome in outcomes) else 1


def posts_in(feed: str) -> tuple[str, ...]:
	return tuple(
		on_apex_domain(link.text)
		for link in ET.fromstring(feed).iterfind("channel/item/link")
		if link.text is not None
	)


def on_apex_domain(url: str) -> str:
	"""Bridgy Fed derives the bridged user from the source URL's domain, and
	this site is registered under the APEX domain (crumpledpaper.tech), not
	the canonical www host. Rewrite www -> apex or Bridgy rejects with
	"400 No user found for domain www.crumpledpaper.tech".

	>>> on_apex_domain("https://www.crumpledpaper.tech/a-post")
	'https://crumpledpaper.tech/a-post'
	"""
	return url.replace("https://www.", "https://", 1)


def federate(client: httpx.Client, post: str) -> Outcome:
	try:
		response = client.post(
			f"{BRIDGY_FED}webmention", data={"source": post, "target": BRIDGY_FED}
		)
	except httpx.TransportError as error:
		return Unreachable(post, repr(error))
	return (Accepted if response.is_success else Rejected)(
		post, response.status_code, response.text
	)


def log(outcomes: Sequence[Outcome]) -> str:
	return "".join(f"{line}\n" for line in (*map(log_entry, outcomes), "", tally(outcomes)))


def log_entry(outcome: Outcome) -> str:
	match outcome:
		case Accepted(post, status, body):
			return group(f"✅ {status}  {post}", body)
		case Rejected(post, status, body):
			return f"{group(f'❌ {status}  {post}', body)}\n{annotation(str(status), post, body)}"
		case Unreachable(post, error):
			return f"{group(f'❌ unreachable  {post}', error)}\n{annotation('unreachable', post, error)}"


def group(title: str, body: str) -> str:
	return f"::group::{title}\n{body}\n::endgroup::"


def annotation(reason: str, post: str, details: str) -> str:
	return f"::error title=Federation failed ({reason})::{post} — {' '.join(details.split())}"


def summary(outcomes: Sequence[Outcome]) -> str:
	return "\n".join(
		(
			"### Bridgy Fed federation",
			"",
			"| status | code | post |",
			"| --- | --- | --- |",
			*map(summary_row, outcomes),
			"",
			f"**{tally(outcomes)}**",
			"",
		)
	)


def summary_row(outcome: Outcome) -> str:
	match outcome:
		case Accepted(post, status, _):
			return f"| ✅ | {status} | {post} |"
		case Rejected(post, status, _):
			return f"| ❌ | {status} | {post} |"
		case Unreachable(post, _):
			return f"| ❌ | unreachable | {post} |"


def tally(outcomes: Sequence[Outcome]) -> str:
	accepted = sum(isinstance(outcome, Accepted) for outcome in outcomes)
	return f"Federated {accepted}/{len(outcomes)} post(s); {len(outcomes) - accepted} failed."


if __name__ == "__main__":
	sys.exit(main())
