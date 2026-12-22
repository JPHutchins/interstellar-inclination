import bluesky from "../data/bluesky-posts.json";
import { normalizeUrl } from "@utils/normalize-url";

const links: Readonly<Record<string, string>> = bluesky.links;

export const blueskyUrlFor = (postUrl: string): string | undefined => links[normalizeUrl(postUrl)];
