from urllib.parse import parse_qs

import httpx
import pytest

from crumpled_paper.federate import (
	Accepted,
	Outcome,
	Rejected,
	Unreachable,
	federate,
	log,
	posts_in,
	summary,
)

POST = "https://crumpledpaper.tech/a-post"


def test_only_the_links_of_posts_are_read_from_the_feed() -> None:
	assert posts_in("""<?xml version="1.0"?>
		<rss xmlns:atom="http://www.w3.org/2005/Atom"><channel>
			<link>https://www.crumpledpaper.tech/</link>
			<atom:link href="https://www.crumpledpaper.tech/rss.xml" rel="self"/>
			<item><link>https://www.crumpledpaper.tech/first</link></item>
			<item><link>https://www.crumpledpaper.tech/second</link></item>
		</channel></rss>""") == (
		"https://crumpledpaper.tech/first",
		"https://crumpledpaper.tech/second",
	)


@pytest.mark.parametrize(
	("status", "expected"),
	[
		(200, Accepted(POST, 200, "body")),
		(202, Accepted(POST, 202, "body")),
		(302, Rejected(POST, 302, "body")),
		(400, Rejected(POST, 400, "body")),
		(500, Rejected(POST, 500, "body")),
	],
)
def test_outcome_follows_the_status(status: int, expected: Outcome) -> None:
	with httpx.Client(
		transport=httpx.MockTransport(lambda _: httpx.Response(status, text="body"))
	) as client:
		assert federate(client, POST) == expected


def test_the_webmention_names_the_post_and_bridgy_fed() -> None:
	def respond(request: httpx.Request) -> httpx.Response:
		assert request.method == "POST"
		assert request.url == "https://fed.brid.gy/webmention"
		return httpx.Response(202, json=parse_qs(request.content.decode()))

	with httpx.Client(transport=httpx.MockTransport(respond)) as client:
		outcome = federate(client, POST)
	assert isinstance(outcome, Accepted)
	assert httpx.Response(200, text=outcome.body).json() == {
		"source": [POST],
		"target": ["https://fed.brid.gy/"],
	}


def test_a_network_failure_does_not_stop_the_other_posts() -> None:
	def refuse(request: httpx.Request) -> httpx.Response:
		raise httpx.ConnectError("refused", request=request)

	with httpx.Client(transport=httpx.MockTransport(refuse)) as client:
		assert federate(client, POST) == Unreachable(POST, "ConnectError('refused')")


OUTCOMES = (
	Accepted("https://a", 202, "queued"),
	Rejected("https://b", 400, "No user\nfound"),
	Unreachable("https://c", "refused"),
)


def test_every_failure_is_annotated_on_one_line() -> None:
	assert [line for line in log(OUTCOMES).splitlines() if line.startswith("::error")] == [
		"::error title=Federation failed (400)::https://b — No user found",
		"::error title=Federation failed (unreachable)::https://c — refused",
	]


def test_the_summary_lists_every_post_and_the_tally() -> None:
	assert summary(OUTCOMES).splitlines()[4:] == [
		"| ✅ | 202 | https://a |",
		"| ❌ | 400 | https://b |",
		"| ❌ | unreachable | https://c |",
		"",
		"**Federated 1/3 post(s); 2 failed.**",
	]
