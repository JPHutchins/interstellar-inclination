import type { APIRoute } from "astro";
import { buildFeed } from "@utils/feed";
import { requireSite } from "@utils/site-url";

export const GET: APIRoute = async ({ site }) =>
	new Response((await buildFeed(requireSite(site))).atom1(), {
		headers: { "Content-Type": "application/atom+xml; charset=utf-8" },
	});
