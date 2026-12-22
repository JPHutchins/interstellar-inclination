import { Feed } from "feed";
import { publishedPosts } from "@data/posts";
import { site } from "@data/site";

export const buildFeed = async (home: URL): Promise<Feed> => {
	const posts = await publishedPosts();

	const feed = new Feed({
		title: site.name,
		description: `Technical writing on software, firmware, and Python by ${site.author}.`,
		id: home.href,
		link: home.href,
		language: "en",
		copyright: `© ${new Date().getFullYear()} ${site.author}`,
		updated: posts[0]?.date ?? new Date(),
		feedLinks: {
			atom: new URL("atom.xml", home).href,
			rss: new URL("rss.xml", home).href,
		},
		author: { name: site.author, link: home.href },
	});

	for (const post of posts) {
		const url = new URL(post.slug, home).href;
		feed.addItem({
			title: post.title,
			id: url,
			link: url,
			description: post.preview,
			date: post.date,
			category: post.tags.map((name) => ({ name })),
			author: [{ name: post.author }],
		});
	}

	return feed;
};
